/** The small part of 3D drawing that the cards need: easing, rotations, and one WebGL painter for bent rectangles. */

export const lerp = (a: number, b: number, t: number) => (1 - t) * a + t * b;
export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/** 0 before `min`, 1 after `max`, eased in between. */
export const smoothstep = (v: number, min: number, max: number) => {
  const x = clamp((v - min) / (max - min), 0, 1);
  return x * x * (3 - 2 * x);
};
/** Softer than `smoothstep`, from 0 to 1. */
export const smootherstep = (v: number) => {
  const x = clamp(v, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

/** A rotation as a quaternion: x, y, z, w. */
export type Quat = [number, number, number, number];

/** Rotation by three angles in radians: around z first, then x, then y. */
export function turn(out: Quat, rx: number, ry: number, rz: number) {
  const c1 = Math.cos(rx / 2);
  const c2 = Math.cos(ry / 2);
  const c3 = Math.cos(rz / 2);
  const s1 = Math.sin(rx / 2);
  const s2 = Math.sin(ry / 2);
  const s3 = Math.sin(rz / 2);
  out[0] = s1 * c2 * c3 + c1 * s2 * s3;
  out[1] = c1 * s2 * c3 - s1 * c2 * s3;
  out[2] = c1 * c2 * s3 - s1 * s2 * c3;
  out[3] = c1 * c2 * c3 + s1 * s2 * s3;
}

/** Rotation by two angles in radians: around y first, then x. */
export function tip(out: Quat, rx: number, ry: number) {
  const c1 = Math.cos(rx / 2);
  const c2 = Math.cos(ry / 2);
  const s1 = Math.sin(rx / 2);
  const s2 = Math.sin(ry / 2);
  out[0] = s1 * c2;
  out[1] = c1 * s2;
  out[2] = s1 * s2;
  out[3] = c1 * c2;
}

/** Turns `q` towards `to` along the shortest way; `t` from 0 to 1. */
export function slerp(q: Quat, to: Quat, t: number) {
  let dot = q[0] * to[0] + q[1] * to[1] + q[2] * to[2] + q[3] * to[3];
  const side = dot < 0 ? -1 : 1;
  dot *= side;
  let a = 1 - t;
  let b = t;
  const close = dot >= 0.9995;
  if (!close) {
    const angle = Math.acos(dot);
    const sin = Math.sin(angle);
    a = Math.sin(a * angle) / sin;
    b = Math.sin(b * angle) / sin;
  }
  for (let i = 0; i < 4; i++) q[i] = q[i] * a + to[i] * side * b;
  if (close) {
    const length = Math.hypot(...q);
    for (let i = 0; i < 4; i++) q[i] /= length;
  }
}

/** A 4 by 4 matrix, column by column. */
export type Matrix = Float64Array;

/** Matrix for size, then rotation, then position. */
export function place(out: Matrix, x: number, y: number, z: number, q: Quat, sx: number, sy: number, sz: number) {
  const [i, j, k, w] = q;
  out[0] = (1 - 2 * (j * j + k * k)) * sx;
  out[1] = 2 * (i * j + w * k) * sx;
  out[2] = 2 * (i * k - w * j) * sx;
  out[4] = 2 * (i * j - w * k) * sy;
  out[5] = (1 - 2 * (i * i + k * k)) * sy;
  out[6] = 2 * (j * k + w * i) * sy;
  out[8] = 2 * (i * k + w * j) * sz;
  out[9] = 2 * (j * k - w * i) * sz;
  out[10] = (1 - 2 * (i * i + j * j)) * sz;
  out[12] = x;
  out[13] = y;
  out[14] = z;
  out[15] = 1;
}

export function multiply(out: Matrix, a: Matrix, b: Matrix) {
  for (let c = 0; c < 16; c += 4)
    for (let r = 0; r < 4; r++) out[c + r] = a[r] * b[c] + a[r + 4] * b[c + 1] + a[r + 8] * b[c + 2] + a[r + 12] * b[c + 3];
}

/** A picture for the cards. Set `image` to show it; until then it is black. `painted` is what the graphics card has. */
export type Texture = { image: TexImageSource | null; painted?: TexImageSource | null; handle: WebGLTexture | null };

type Uniform = number | [number, number] | Matrix | Texture;

const NEAR = 0.1;
const FAR = 60;
const STEPS = 12;

/**
 * Draws bent rectangles of `width` by `height`, seen by a camera that stands `distance` away from the middle
 * with an upright view of `fov` degrees. Returns null when the browser has no WebGL.
 */
export function createPainter(
  canvas: HTMLCanvasElement,
  { vertex, fragment, width, height, distance, fov }: {
    vertex: string;
    fragment: string;
    width: number;
    height: number;
    distance: number;
    fov: number;
  },
) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, powerPreference: "high-performance" });
  if (!gl) return null;

  const textures: Texture[] = [];
  const projection: Matrix = new Float64Array(16);
  const slope = Math.tan((fov * Math.PI) / 360);
  let screen = [0, 0];
  let program: WebGLProgram | null = null;
  let buffers: WebGLBuffer[] = [];
  let uniforms: Map<string, WebGLUniformLocation | null> | null = null;

  const buffer = (target: number, data: AllowSharedBufferSource) => {
    const made = gl.createBuffer();
    gl.bindBuffer(target, made);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    buffers.push(made);
  };

  /** Everything that lives on the graphics card. Runs again when the browser took it away and gave it back. */
  const build = () => {
    const made = gl.createProgram();
    [vertex, fragment].forEach((source, i) => {
      const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
      if (!shader) return;
      gl.shaderSource(shader, `#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n${source}`);
      gl.compileShader(shader);
      gl.attachShader(made, shader);
      gl.deleteShader(shader);
    });
    gl.bindAttribLocation(made, 0, "position");
    gl.linkProgram(made);
    program = made;
    uniforms = null;

    // A flat grid; the vertex shader bends it.
    const points: number[] = [];
    const corners: number[] = [];
    const row = STEPS + 1;
    for (let y = 0; y <= STEPS; y++)
      for (let x = 0; x <= STEPS; x++) {
        points.push(x * (width / STEPS) - width / 2, height / 2 - y * (height / STEPS), x / STEPS, 1 - y / STEPS);
        if (x === STEPS || y === STEPS) continue;
        const a = x + row * y;
        corners.push(a, a + row, a + 1, a + row, a + row + 1, a + 1);
      }
    buffers = [];
    buffer(gl.ARRAY_BUFFER, new Float32Array(points));
    buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(corners));
    // Position and picture position in one attribute.
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    // Colours go through as they are in the file.
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.viewport(0, 0, screen[0], screen[1]);
    textures.forEach((texture) => {
      texture.handle = null;
      texture.painted = undefined;
    });
  };

  const upload = (texture: Texture) => {
    texture.painted = texture.image;
    texture.handle ??= gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture.handle);
    const { TEXTURE_2D, RGBA, RGBA8, UNSIGNED_BYTE } = gl;
    if (!texture.image) return gl.texImage2D(TEXTURE_2D, 0, RGBA8, 1, 1, 0, RGBA, UNSIGNED_BYTE, new Uint8Array(4));
    gl.texImage2D(TEXTURE_2D, 0, RGBA8, RGBA, UNSIGNED_BYTE, texture.image);
    gl.generateMipmap(TEXTURE_2D);
    gl.texParameteri(TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
    if (sharp)
      gl.texParameteri(
        TEXTURE_2D,
        sharp.TEXTURE_MAX_ANISOTROPY_EXT,
        Math.min(8, gl.getParameter(sharp.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),
      );
  };

  const onLost = (e: Event) => e.preventDefault(); // Asks the browser to give it back.
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", build);
  build();

  return {
    texture(): Texture {
      const texture: Texture = { image: null, handle: null };
      textures.push(texture);
      return texture;
    },

    /** Sets the number of pixels and returns how much of the scene is visible in the middle. */
    resize(w: number, h: number, sharpness: number) {
      canvas.width = Math.floor(w * sharpness);
      canvas.height = Math.floor(h * sharpness);
      screen = [Math.round(w * sharpness), Math.round(h * sharpness)];
      gl.viewport(0, 0, screen[0], screen[1]);
      projection[0] = 1 / (slope * (w / h));
      projection[5] = 1 / slope;
      projection[10] = -(FAR + NEAR) / (FAR - NEAR);
      projection[11] = -1;
      projection[14] = (-2 * FAR * NEAR) / (FAR - NEAR);
      const tall = 2 * distance * slope;
      return { w: tall * (w / h), h: tall };
    },

    /** Draws one rectangle for each entry, the farthest first. `matrix` puts it in the scene. */
    draw(items: { matrix: Matrix; uniforms: Record<string, Uniform> }[]) {
      if (!program || gl.isContextLost()) return;
      if (!uniforms) {
        uniforms = new Map();
        gl.useProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(program));
      }
      const known = uniforms;
      const put = (name: string, value: Uniform, unit: number) => {
        if (!known.has(name)) known.set(name, gl.getUniformLocation(program!, name));
        const at = known.get(name)!;
        if (typeof value === "number") gl.uniform1f(at, value);
        else if (value instanceof Float64Array) gl.uniformMatrix4fv(at, false, value);
        else if (Array.isArray(value)) gl.uniform2f(at, value[0], value[1]);
        else {
          gl.activeTexture(gl.TEXTURE0 + unit);
          if (value.painted !== value.image) upload(value);
          else gl.bindTexture(gl.TEXTURE_2D, value.handle);
          gl.uniform1i(at, unit);
          return unit + 1;
        }
        return unit;
      };
      gl.clear(gl.COLOR_BUFFER_BIT);
      put("uProjection", projection, 0);
      // Cards see through each other at their edges, so the order matters.
      for (const { matrix, uniforms } of [...items].sort((a, b) => a.matrix[14] - b.matrix[14])) {
        matrix[14] -= distance;
        put("uMatrix", matrix, 0);
        matrix[14] += distance;
        let unit = 0;
        for (const name in uniforms) unit = put(name, uniforms[name], unit);
        gl.drawElements(gl.TRIANGLES, STEPS * STEPS * 6, gl.UNSIGNED_SHORT, 0);
      }
    },

    dispose() {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", build);
      textures.forEach(({ handle }) => gl.deleteTexture(handle));
      buffers.forEach((made) => gl.deleteBuffer(made));
      gl.deleteProgram(program);
    },
  };
}
