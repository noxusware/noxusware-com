import { useSyncExternalStore } from "react";

const VOLUME = 0.5;
/** Seconds the music takes to fade in or out. */
const FADE = 0.5;

/*
 * The background music. It starts off, and nothing is downloaded until it is turned on.
 * It is kept outside the components, so it carries on from page to page.
 */
let on = false;
let player: { context: AudioContext; volume: GainNode } | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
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

function toggle() {
  setOn(!on);
  listen();
  if (player) settle();
  else void load();
}

function watch(tell: () => void) {
  watchers.add(tell);
  return () => void watchers.delete(tell);
}

export function useMusic() {
  return { on: useSyncExternalStore(watch, () => on, () => false), toggle };
}
