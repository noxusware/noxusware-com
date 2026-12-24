import { useSyncExternalStore } from "react";

const VOLUME = 0.5;
const TAP_VOLUME = 0.12;
/** Seconds the music takes to fade in or out. */
const FADE = 0.5;
const KEY = "noxusware_sound";

/*
 * The background music and the tap of every button. Kept outside the components, so the music
 * carries on from page to page. Nothing is downloaded before the visitor's first click.
 */
let on = false;
let player: { context: AudioContext; volume: GainNode } | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let effects: AudioContext | undefined;
let rest: ReturnType<typeof setTimeout> | undefined;
let listening = false;
const watchers = new Set<() => void>();

function setOn(value: boolean) {
  on = value;
  watchers.forEach((tell) => tell());
}

/** A film is playing with sound, so the music must stay quiet. */
const filmPlaying = () =>
  [...document.querySelectorAll("video")].some((v) => !v.paused && !v.ended && !v.muted && v.volume > 0);

/** Fades to what should be heard now: the music, or nothing. */
function settle() {
  if (!player) return;
  const { context, volume } = player;
  const heard = on && !document.hidden && !filmPlaying();
  clearTimeout(timer);
  if (heard) void context.resume();
  volume.gain.cancelScheduledValues(context.currentTime);
  volume.gain.setTargetAtTime(heard ? VOLUME : 0, context.currentTime, FADE / 4);
  if (!heard) timer = setTimeout(() => void context.suspend(), FADE * 1000);
}

function listen() {
  if (listening) return;
  listening = true;
  // Media events do not bubble, so they are caught on the way down.
  for (const name of ["play", "pause", "ended", "volumechange", "emptied"]) {
    document.addEventListener(name, settle, true);
  }
  document.addEventListener("visibilitychange", settle);
}

async function load() {
  // Made during the click itself, or the browser keeps it silent.
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);
  player = { context, volume };
  try {
    const response = await fetch("/music/background.mp3");
    if (!response.ok) throw new Error(`Music: ${response.status}`);
    const source = context.createBufferSource();
    source.buffer = await context.decodeAudioData(await response.arrayBuffer());
    // An <audio> element leaves a short gap each time it loops. This does not.
    source.loop = true;
    source.connect(volume);
    source.start();
    settle();
  } catch {
    player = null;
    setOn(false);
    void context.close();
  }
}

function turn(value: boolean) {
  setOn(value);
  listen();
  if (player) settle();
  else if (value) void load();
}

function toggle() {
  turn(!on);
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private windows may refuse storage. The choice then lasts until the page is closed.
  }
}

/** The visitor's last choice was silence, or they asked their browser to save data. */
function wantsSilence() {
  try {
    if (localStorage.getItem(KEY) === "off") return true;
  } catch {}
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return connection?.saveData === true;
}

/** A soft, short tap. */
function tap() {
  effects ??= new AudioContext();
  const context = effects;
  clearTimeout(rest);
  void context.resume();
  const now = context.currentTime;
  const tone = context.createOscillator();
  const level = context.createGain();
  tone.type = "sine";
  tone.frequency.setValueAtTime(880, now);
  tone.frequency.exponentialRampToValueAtTime(420, now + 0.06);
  level.gain.setValueAtTime(0.0001, now);
  level.gain.exponentialRampToValueAtTime(TAP_VOLUME, now + 0.004);
  level.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
  tone.connect(level).connect(context.destination);
  tone.start(now);
  tone.stop(now + 0.1);
  rest = setTimeout(() => void context.suspend(), 1000);
}

/**
 * Starts the music at the first click or key press, the earliest a browser allows sound, and
 * gives every button and link a tap. Returns the function that stops listening.
 */
export function startSound() {
  let waiting = !wantsSilence();

  const begin = (event: Event) => {
    if (!waiting || event.isTrusted === false) return;
    waiting = false;
    // The sound button makes its own choice.
    if (event.target instanceof Element && event.target.closest("[data-sound]")) return;
    if (!on) turn(true);
  };
  const onClick = (event: MouseEvent) => {
    begin(event);
    if (on && event.target instanceof Element && event.target.closest("button, a[href], summary, select")) tap();
  };
  const onKey = (event: KeyboardEvent) => {
    // Browsers do not count these as the visitor acting on the page.
    if (!["Escape", "Tab", "Shift", "Control", "Alt", "Meta"].includes(event.key)) begin(event);
  };

  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKey, true);
  return () => {
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("keydown", onKey, true);
  };
}

function watch(tell: () => void) {
  watchers.add(tell);
  return () => void watchers.delete(tell);
}

export function useSound() {
  return { on: useSyncExternalStore(watch, () => on, () => false), toggle };
}
