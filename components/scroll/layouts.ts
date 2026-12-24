import { Euler, MathUtils, Quaternion } from "three";
import { SITE_H, SITE_W } from "./sitePicture";

/** Where one card sits. Sizes are in world units: a card is 0.75 wide and 1 tall at scale 1. */
export type Pose = { x: number; y: number; z: number; s: number; q: Quaternion };

type View = { w: number; h: number };
type Layout = (i: number, n: number, t: number, view: View, out: Pose) => void;

/** How many different card pictures there are. */
export const CARD_COUNT = 10;

const euler = new Euler();
const TAU = Math.PI * 2;

/** Repeatable random number from 0 to 1. */
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function set(out: Pose, x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number) {
  out.x = x;
  out.y = y;
  out.z = z;
  out.s = s;
  out.q.setFromEuler(euler.set(rx, ry, rz, "YXZ"));
}

/** How the web page is cut into cards. */
export const siteGrid = (n: number) => (n >= 28 ? { cols: 7, rows: 4 } : { cols: 5, rows: 3 });

/** Makes the tiles slightly narrower or wider so that together they have the page's shape. */
export const siteStretch = (n: number) => {
  const { cols, rows } = siteGrid(n);
  return SITE_W / SITE_H / ((cols * 0.75) / rows);
};

const wrap = (v: number, n: number) => ((v % n) + n) % n;

export const layouts = {
  /**
   * Two loose rows drifting sideways, all below the headline so it stays clear.
   * Every picture floats once: cards that would repeat one wait at size zero.
   */
  scatter(i, _n, t, view, out) {
    const row = i % 2;
    const slots = CARD_COUNT / 2;
    const wide = view.w > view.h;
    const slot = Math.floor(i / 2) + row * 0.5 + (rand(i, 5) - 0.5) * 0.2;
    const drift = (row === 1 ? -1 : 1) * t * 0.045;
    const across = wrap(slot + drift, slots) / slots - 0.5;
    set(
      out,
      across * Math.max(view.w + 2.6, slots * 1.7),
      view.h * ((wide ? -0.12 : -0.13) - row * (wide ? 0.27 : 0.22) - rand(i, 6) * 0.03),
      (rand(i, 1) - 0.7) * 1.2,
      (rand(i, 2) - 0.5) * 0.6 + Math.sin(t * 0.4 + i) * 0.06,
      (rand(i, 3) - 0.5) * 0.8,
      (rand(i, 4) - 0.5) * 0.4,
      i < CARD_COUNT ? (wide ? 1.4 : 1.15) : 0,
    );
  },

  /** Cards standing like the pages of a round book. */
  ring(i, n, t, _view, out) {
    const a = (i / n) * TAU + t * 0.16;
    set(out, Math.cos(a) * 2.1, 0, Math.sin(a) * 2.1, 0, -a, 0, 1.75);
  },

  /** A sheet of cards rippling away from the viewer. */
  wave(i, n, t, _view, out) {
    const cols = Math.ceil(Math.sqrt(n * 1.4));
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = (col - (cols - 1) / 2) * 1.15;
    const z = (row - 2) * 1.4;
    const lift = Math.sin(x * 0.7 + t * 0.7 + row * 0.6);
    set(out, x, lift * 0.45, z, -1.05 + lift * 0.18, 0, 0, 1.3);
  },

  /** Posts: a ring facing out, like a full calendar turning. */
  posts(i, n, t, _view, out) {
    const a = (i / n) * TAU + t * 0.2;
    const row = i % 2 ? 0.72 : -0.72;
    set(out, Math.cos(a) * 1.9, row, Math.sin(a) * 1.9, 0, Math.PI / 2 - a, 0, 1.2);
  },

  /** Ads: columns sliding past each other. */
  ads(i, n, t, _view, out) {
    const cols = 4;
    const rows = Math.ceil(n / cols);
    const col = i % cols;
    const row = Math.floor(i / cols);
    const slide = wrap(row + (col % 2 ? t : -t) * 0.22, rows) - rows / 2;
    set(out, (col - 1.5) * 1.02, slide * 1.34, 0, 0, -0.18, 0, 1.24);
  },

  /** Budget: three piles sized 25, 35 and 40 percent, like the sample plan. */
  budget(i, n, t, _view, out) {
    const a = Math.round(n * 0.25);
    const b = Math.round(n * 0.6);
    const pile = i < a ? 0 : i < b ? 1 : 2;
    const level = i - [0, a, b][pile];
    const step = 7.2 / n;
    set(out, (pile - 1) * 1.5, -1.5 + level * step, 0, -1.25, 0, Math.sin(t * 0.5 + level * 0.25) * 0.12, 1.45);
  },

  /** Targets: rings around one card in the middle. */
  targets(i, n, t, _view, out) {
    if (i === 0) return set(out, 0, 0, 0.6, 0, 0, 0, 1.35);
    const inner = Math.round((n - 1) * 0.36);
    const near = i <= inner;
    const count = near ? inner : n - 1 - inner;
    const a = ((near ? i - 1 : i - 1 - inner) / count) * TAU + t * (near ? 0.2 : -0.12);
    const r = near ? 1.3 : 2.25;
    set(out, Math.cos(a) * r, Math.sin(a) * r, 0, 0, 0, a - Math.PI / 2, near ? 0.66 : 0.72);
  },

  /** Images: one card in front, the rest turning away on both sides. */
  images(i, n, t, _view, out) {
    const o = wrap(i + t * 0.45, n) - n / 2;
    const side = MathUtils.clamp(o, -1, 1);
    const far = Math.abs(o);
    set(
      out,
      side * 1.15 + (o - side) * 0.55,
      0,
      -Math.min(far, 1) * 1.1 - far * 0.12,
      0,
      -side * 0.85,
      0,
      2.4 * (1 - MathUtils.smoothstep(far, 2.6, 4)),
    );
  },

  /** Sharing: one hand of cards, held out. */
  share(i, _n, t, _view, out) {
    const k = i % 9;
    const a = (k - 4) * (0.15 + Math.sin(t * 0.8) * 0.015);
    set(out, Math.sin(a) * 2.8, Math.cos(a) * 2.8 - 2.7, k * 0.03 - Math.floor(i / 9) * 0.3, 0, 0, -a, i < 9 ? 1.8 : 0);
  },

  /**
   * The cards laid edge to edge with their backs to the viewer. The backs carry pieces of one web page
   * (see `sitePicture.ts`). Cards that are left over shrink away.
   */
  site(i, n, _t, view, out) {
    const { cols, rows } = siteGrid(n);
    const here = i < cols * rows;
    const col = i % cols;
    const row = Math.floor(i / cols) % rows;
    // On a computer the page stays inside its half of the screen.
    const tall = view.w > view.h ? Math.min(4.4, view.w * 0.36) : 4.4;
    const s = tall / rows;
    set(out, (col - (cols - 1) / 2) * 0.75 * s * siteStretch(n), ((rows - 1) / 2 - row) * s, 0, 0, Math.PI, 0, here ? s : 0);
  },

  /** One neat pile. */
  stack(i, n, t, _view, out) {
    const k = i / n;
    set(out, 0, 0, -k * 1.2, 0, 0, (0.5 - k) * 0.5 + Math.sin(t * 0.6) * 0.03, 2.3);
  },
} satisfies Record<string, Layout>;

export type LayoutName = keyof typeof layouts;
