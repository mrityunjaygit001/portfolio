import { FRAGMENT, VERTEX } from "./energyShader";

export type EnergyState = { intro: number; zoom: number; flash: number; fade: number; px: number; py: number };

type Layer = { gl: WebGLRenderingContext; canvas: HTMLCanvasElement; uniforms: Record<string, WebGLUniformLocation | null> };

const NAMES = ["uRes", "uTime", "uIntro", "uZoom", "uFlash", "uFade", "uSide", "uScale", "uPointer"];

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader compile failed");
  return s;
}

function createLayer(canvas: HTMLCanvasElement, side: number): Layer {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("WebGL unavailable");
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link failed");
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uniforms = Object.fromEntries(NAMES.map(n => [n, gl.getUniformLocation(prog, n)]));
  gl.uniform1f(uniforms.uSide, side);
  return { gl, canvas, uniforms };
}

/**
 * Drives both canvases from one clock. Time runs in slow motion by default and speeds up with
 * scroll velocity; resolution adapts downward if frames take too long.
 */
export function createEnergy(back: HTMLCanvasElement, front: HTMLCanvasElement) {
  const layers = [createLayer(back, 0), createLayer(front, 1)];
  let quality = 0.8;
  let width = 0;
  let height = 0;

  const resize = () => {
    const rect = back.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, Math.round(rect.width * dpr * quality));
    height = Math.max(1, Math.round(rect.height * dpr * quality));
    for (const l of layers) {
      l.canvas.width = width;
      l.canvas.height = height;
      l.gl.viewport(0, 0, width, height);
    }
  };

  const draw = (time: number, s: EnergyState) => {
    const aspect = width / height;
    for (const l of layers) {
      const { gl, uniforms: u } = l;
      gl.uniform2f(u.uRes, width, height);
      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uIntro, s.intro);
      gl.uniform1f(u.uZoom, s.zoom);
      gl.uniform1f(u.uFlash, s.flash);
      gl.uniform1f(u.uFade, s.fade);
      gl.uniform1f(u.uScale, Math.min(1, aspect / 1.2));
      gl.uniform2f(u.uPointer, s.px, s.py);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };

  // Adaptive quality: drop resolution on slow devices.
  let slow = 0;
  const report = (ms: number) => {
    slow = ms > 26 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 30 && quality > 0.45) {
      quality *= 0.8;
      slow = 0;
      resize();
    }
  };

  const dispose = () => {
    for (const l of layers) l.gl.getExtension("WEBGL_lose_context")?.loseContext();
  };

  resize();
  return { resize, draw, report, dispose };
}
