"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { MotionValue } from "motion/react";
import {
  CanvasTexture,
  Group,
  LinearFilter,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  DoubleSide,
  Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from "three";
import { CARD_COUNT, layouts, siteGrid, siteStretch, type LayoutName, type Pose } from "./layouts";
import { paintSite, SITE_H, SITE_W, type SiteCopy } from "./sitePicture";

/** From `from` to `to` (scroll progress) the cards hold this layout; between keys they fly across. */
export type StageKey = {
  from: number;
  to: number;
  layout: LayoutName;
  /** Offset as a share of the visible width and height. */
  x?: number;
  y?: number;
  scale?: number;
  /** Tilt of the whole group, in radians. */
  tilt?: number;
};

export const CARD_SOURCES = Array.from(
  { length: CARD_COUNT },
  (_, i) => `/leedza/cards/${String(i + 1).padStart(2, "0")}.webp`,
);

const PAD = 1.3; // The mesh is larger than the picture so blurred edges have room.

const vertexShader = /* glsl */ `
  uniform float uBend;
  varying vec2 vUv;
  varying vec4 vClip;
  void main() {
    vUv = (uv - 0.5) * ${PAD.toFixed(1)} + 0.5;
    vec3 p = position;
    p.z -= uBend * (p.x * p.x * 1.2 + p.y * p.y * 0.5);
    vClip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_Position = vClip;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec2 uAxis;
  // The web page on the backs of the cards: this card's piece, and how far the page has formed (0 to 1).
  uniform sampler2D uSite;
  uniform vec2 uCell;
  uniform vec2 uGrid;
  uniform float uBuilt;
  varying vec2 vUv;
  varying vec4 vClip;

  vec4 site(vec2 uv) {
    // Finished tiles overlap by a hair, so no line shows between them.
    vec2 over = abs(uv - 0.5) - 0.5 - 0.006;
    if (max(over.x, over.y) > 0.0) return vec4(0.0);
    vec2 page = vec2(uCell.x + uv.x, uGrid.y - 1.0 - uCell.y + uv.y) / uGrid;
    vec2 size = vec2(${(SITE_W / SITE_H).toFixed(3)}, 1.0);
    vec2 d = abs((page - 0.5) * size) - size * 0.5 + 0.03;
    float edge = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.03;
    float soft = max(fwidth(edge), 0.0008);
    float a = 1.0 - smoothstep(-soft, 0.0, edge);
    vec3 colour = mix(texture2D(uSite, clamp(page, 0.0, 1.0)).rgb, vec3(0.8), smoothstep(-0.004, -0.002, edge));
    return vec4(colour * a, a);
  }

  vec4 card(vec2 uv) {
    vec2 size = vec2(0.75, 1.0);
    vec2 d = abs((uv - 0.5) * size) - size * 0.5 + 0.035;
    float edge = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.035;
    float soft = max(fwidth(edge), 0.0015);
    float a = 1.0 - smoothstep(-soft, soft * 0.5, edge);
    vec2 at = gl_FrontFacing ? uv : vec2(1.0 - uv.x, uv.y);
    vec4 front = a > 0.0 ? vec4(texture2D(uMap, clamp(at, 0.0, 1.0)).rgb * a, a) : vec4(0.0);
    if (uBuilt > 0.0) {
      // Loose tiles keep the card's round corners; they square off as they lock together.
      vec4 whole = site(at);
      vec4 piece = whole * mix(a, 1.0, smoothstep(0.85, 1.0, uBuilt));
      front = mix(front, piece, smoothstep(0.42, 0.6, uBuilt));
    }
    return front;
  }

  void main() {
    vec2 screen = vClip.xy / vClip.w;
    float amount = max(smoothstep(0.72, 1.05, abs(screen.x)), smoothstep(0.72, 1.1, abs(screen.y)));
    amount *= 1.0 - smoothstep(0.5, 0.9, uBuilt);
    vec4 color;
    if (amount < 0.01) {
      color = card(vUv);
    } else {
      // Smear towards the edge of the screen. Each step carries one part of the spectrum,
      // so the colours separate without reading the picture three times.
      vec2 dir = uAxis * amount * 0.2;
      color = vec4(0.0);
      vec3 weight = vec3(0.0);
      for (int i = 0; i < 6; i++) {
        float k = float(i) / 5.0;
        vec3 w = max(1.0 - abs(k - vec3(0.8, 0.5, 0.2)) * 2.2, 0.0) + 0.12;
        vec4 c = card(vUv + dir * (k - 0.5));
        color.rgb += c.rgb * w;
        color.a += c.a;
        weight += w;
      }
      color.rgb /= weight;
      color.a /= 6.0;
    }
    color *= uOpacity;
    if (color.a < 0.004) discard;
    gl_FragColor = color;
  }
`;

const pose = (): Pose => ({ x: 0, y: 0, z: 0, s: 1, q: new Quaternion() });

/** Two neighbouring keys and how far (0–1) the cards are between them. */
function locate(keys: StageKey[], p: number) {
  let i = 0;
  while (i < keys.length - 1 && p >= keys[i + 1].from) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const mix = a === b || p <= a.to ? 0 : (p - a.to) / (b.from - a.to);
  return { a, b, mix };
}

/** The 3D cards. Fills its parent and follows `progress` through `keys`. */
export default function CardStage({
  progress,
  keys,
  site,
}: {
  progress: MotionValue<number>;
  keys: StageKey[];
  /** Words for the web page that the "site" layout builds. Only needed with that layout. */
  site?: SiteCopy;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useRef(keys);
  const siteRef = useRef<CanvasTexture | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    keysRef.current = keys;
  }, [keys]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    } catch {
      const id = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(id);
    }
    renderer.outputColorSpace = SRGBColorSpace;

    const small = window.innerWidth < 768;
    const count = small ? 20 : 30;
    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 60);
    camera.position.z = 10;
    const group = new Group();
    scene.add(group);

    const geometry = new PlaneGeometry(0.75 * PAD, PAD, 12, 12);
    const loader = new TextureLoader();
    const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const textures: Texture[] = CARD_SOURCES.map((src) => {
      // The shader passes colours straight through, so the texture stays unconverted.
      const texture = loader.load(src);
      texture.anisotropy = anisotropy;
      texture.magFilter = LinearFilter;
      return texture;
    });
    const siteBoard = document.createElement("canvas");
    const siteTexture = new CanvasTexture(siteBoard);
    siteTexture.anisotropy = anisotropy;
    siteRef.current = siteTexture;
    const grid = siteGrid(count);
    const stretch = siteStretch(count);

    const cards = Array.from({ length: count }, (_, i) => {
      const material = new ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
        side: DoubleSide,
        uniforms: {
          uMap: { value: textures[i % textures.length] },
          uBend: { value: 0.18 },
          uOpacity: { value: 0 },
          uAxis: { value: new Vector2(1, 0) },
          uSite: { value: siteTexture },
          uCell: { value: new Vector2(i % grid.cols, Math.floor(i / grid.cols)) },
          uGrid: { value: new Vector2(grid.cols, grid.rows) },
          uBuilt: { value: 0 },
        },
      });
      const mesh = new Mesh(geometry, material);
      group.add(mesh);
      return mesh;
    });

    const view = { w: 1, h: 1 };
    // Starts sharp and gets softer only on computers that can't keep up.
    let sharpness = Math.min(window.devicePixelRatio, 1.25);
    let slowFrames = 0;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setPixelRatio(sharpness);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      view.h = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
      view.w = view.h * camera.aspect;
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const pointer = new Vector2();
    const onPointer = (e: PointerEvent) =>
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const from = pose();
    const to = pose();
    let raf = 0;
    let last = 0;
    let time = 0;
    let shown = 0;
    let eased = progress.get();
    let turnX = 0;
    let turnY = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const moving = Math.abs(progress.get() - eased) > 0.0004 || shown < 1;
      // The slow drift needs half the frames; scrolling gets all of them.
      if (!moving && now - last < 30) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      slowFrames = moving && dt > 0.021 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 24 && sharpness > 0.75) {
        sharpness = Math.max(0.75, sharpness * 0.82);
        slowFrames = 0;
        resize();
      }
      last = now;
      const target = progress.get();
      // Scrolling also pushes the cards along, so every layout answers the wheel.
      time += dt + Math.abs(target - eased) * 6;
      eased += (target - eased) * (1 - Math.exp(-dt * 9));
      if (textures[0].image) shown = Math.min(1, shown + dt / 1.5);

      const { a, b, mix } = locate(keysRef.current, eased);
      const whole = MathUtils.smootherstep(mix, 0, 1);
      const fit = Math.min(1, view.w / 7.5);
      const ax = (a.x ?? 0) * view.w;
      const ay = (a.y ?? 0) * view.h;
      const bx = (b.x ?? 0) * view.w;
      const by = (b.y ?? 0) * view.h;
      const as = (a.scale ?? 1) * (a.layout === "scatter" ? 1 : fit);
      const bs = (b.scale ?? 1) * (b.layout === "scatter" ? 1 : fit);

      turnX += (pointer.y * 0.06 - turnX) * 0.05;
      turnY += (pointer.x * 0.09 - turnY) * 0.05;
      group.rotation.set(MathUtils.lerp(a.tilt ?? 0, b.tilt ?? 0, whole) + turnX, turnY, 0);
      // Turn around the group's own middle, not the middle of the screen.
      group.position.set(MathUtils.lerp(ax, bx, whole), MathUtils.lerp(ay, by, whole), 0);

      cards.forEach((mesh, i) => {
        const late = (i / count) * 0.35;
        const m = MathUtils.smootherstep((mix - late) / 0.65, 0, 1);
        layouts[a.layout](i, count, time, view, from);
        if (m > 0) {
          layouts[b.layout](i, count, time, view, to);
        }
        const k = m > 0 ? m : 0;
        const x = k ? MathUtils.lerp(from.x * as, to.x * bs, k) : from.x * as;
        const y = k ? MathUtils.lerp(from.y * as, to.y * bs, k) : from.y * as;
        const z = k ? MathUtils.lerp(from.z * as, to.z * bs, k) : from.z * as;
        const s = k ? MathUtils.lerp(from.s * as, to.s * bs, k) : from.s * as;
        const intro = 1 - Math.pow(1 - MathUtils.clamp(shown * 1.6 - (i / count) * 0.6, 0, 1), 3);

        mesh.position.set(x * intro, y * intro, z + Math.sin(k * Math.PI) * 0.7);
        mesh.quaternion.copy(from.q);
        if (k) mesh.quaternion.slerp(to.q, k);
        const built = (a.layout === "site" ? 1 - k : 0) + (b.layout === "site" ? k : 0);
        const flat = MathUtils.smoothstep(built, 0.6, 1);
        const size = Math.max(0.0001, s * (0.6 + intro * 0.4));
        mesh.scale.set(size * MathUtils.lerp(1, stretch, flat), size, size);
        mesh.visible = s > 0.01;

        const u = mesh.material.uniforms;
        u.uOpacity.value = Math.min(1, intro * 1.5);
        u.uBuilt.value = built;
        u.uBend.value = 0.16 * (1 - flat) + Math.sin(k * Math.PI) * 0.5;
        const len = Math.hypot(mesh.position.x + group.position.x, mesh.position.y + group.position.y) || 1;
        u.uAxis.value.set((mesh.position.x + group.position.x) / len, (mesh.position.y + group.position.y) / len);
      });

      renderer.render(scene, camera);
    };

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(frame);
    });
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      visible.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      cards.forEach((mesh) => mesh.material.dispose());
      textures.forEach((texture) => texture.dispose());
      siteTexture.dispose();
      siteRef.current = null;
      geometry.dispose();
      renderer.dispose();
    };
  }, [progress]);

  const { title, text, button, rtl } = site ?? {};
  useEffect(() => {
    if (!title || !text || !button) return;
    let current = true;
    // Painted on a fresh canvas each time, so a change of language never shows half a page.
    const board = document.createElement("canvas");
    const share = window.innerWidth < 768 ? 0.6 : 1;
    board.width = SITE_W * share;
    board.height = SITE_H * share;
    paintSite(board, { title, text, button, rtl: !!rtl }).then(() => {
      const texture = siteRef.current;
      if (!current || !texture) return;
      texture.dispose();
      texture.image = board;
      texture.needsUpdate = true;
    });
    return () => {
      current = false;
    };
  }, [title, text, button, rtl]);

  if (failed) {
    return (
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[12%] flex justify-center gap-4">
        {CARD_SOURCES.slice(0, 5).map((src) => (
          <Image key={src} src={src} alt="" width={150} height={200} className="rounded-xl" />
        ))}
      </div>
    );
  }

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
