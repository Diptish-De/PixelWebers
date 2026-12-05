"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform vec2 uCover;
uniform float uAspect;
uniform float uHover;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 d = vUv - uMouse;
  d.x *= uAspect;
  float dist = length(d);
  float lens = smoothstep(0.5, 0.0, dist);
  float ripple = sin(dist * 30.0 - uTime * 5.0) * exp(-dist * 7.0);
  vec2 dir = d / max(dist, 1e-4);
  vec2 disp = dir * (ripple * 0.01 + lens * 0.022) * uHover + uVel * lens * 0.06;

  vec2 uv = (vUv - 0.5) * uCover * (1.0 - 0.06 * uHover) + 0.5 - disp;
  float speed = length(uVel);
  vec2 splitDir = speed > 1e-4 ? uVel / speed : vec2(1.0, 0.0);
  float split = (0.0035 + speed * 0.1) * uHover * (0.35 + lens);

  float r = texture2D(uTex, uv + splitDir * split).r;
  float g = texture2D(uTex, uv).g;
  float b = texture2D(uTex, uv - splitDir * split).b;
  gl_FragColor = vec4(r, g, b, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
}

/**
 * Wraps an image (usually next/image with `fill`). On hover, a short-lived WebGL layer takes over
 * and bends the picture around the cursor like liquid glass, splitting red, green and blue as the
 * cursor moves. The layer exists only while hovered, so there is never more than one GL context.
 * Touch and reduced motion get the plain image with a gentle CSS zoom.
 */
export function DistortImage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let gl: WebGLRenderingContext | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let raf = 0;
    let hovering = false;
    let hover = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, vx: 0, vy: 0 };
    let u: Record<string, WebGLUniformLocation | null> = {};
    let start = 0;

    const teardown = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      canvas?.remove();
      gl = null;
      canvas = null;
    };

    const setup = () => {
      const img = host.querySelector("img");
      if (!img || !img.complete || !img.naturalWidth) return false;
      canvas = document.createElement("canvas");
      canvas.className = "distort-canvas";
      canvas.setAttribute("aria-hidden", "true");
      const ctx = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false });
      if (!ctx) {
        canvas = null;
        return false;
      }
      gl = ctx;
      const vs = compile(ctx, ctx.VERTEX_SHADER, VERT);
      const fs = compile(ctx, ctx.FRAGMENT_SHADER, FRAG);
      const prog = ctx.createProgram();
      if (!vs || !fs || !prog) {
        teardown();
        return false;
      }
      ctx.attachShader(prog, vs);
      ctx.attachShader(prog, fs);
      ctx.linkProgram(prog);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
        teardown();
        return false;
      }
      ctx.useProgram(prog);

      const buf = ctx.createBuffer();
      ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
      ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
      const loc = ctx.getAttribLocation(prog, "aPos");
      ctx.enableVertexAttribArray(loc);
      ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);

      const tex = ctx.createTexture();
      ctx.bindTexture(ctx.TEXTURE_2D, tex);
      ctx.pixelStorei(ctx.UNPACK_FLIP_Y_WEBGL, true);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
      try {
        ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGBA, ctx.RGBA, ctx.UNSIGNED_BYTE, img);
      } catch {
        teardown();
        return false;
      }

      u = Object.fromEntries(
        ["uTex", "uMouse", "uVel", "uCover", "uAspect", "uHover", "uTime"].map((n) => [n, ctx.getUniformLocation(prog, n)]),
      );
      ctx.uniform1i(u.uTex, 0);

      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.viewport(0, 0, canvas.width, canvas.height);
      const ca = rect.width / rect.height;
      const ia = img.naturalWidth / img.naturalHeight;
      ctx.uniform2f(u.uCover, ca > ia ? 1 : ca / ia, ca > ia ? ia / ca : 1);
      ctx.uniform1f(u.uAspect, ca);

      host.appendChild(canvas);
      start = performance.now();
      return true;
    };

    const draw = (now: number) => {
      raf = 0;
      if (!gl) return;
      hover += ((hovering ? 1 : 0) - hover) * 0.08;
      const px = mouse.x;
      const py = mouse.y;
      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;
      mouse.vx += (mouse.x - px - mouse.vx) * 0.25;
      mouse.vy += (mouse.y - py - mouse.vy) * 0.25;

      gl.uniform2f(u.uMouse, mouse.x, mouse.y);
      gl.uniform2f(u.uVel, mouse.vx * 4, mouse.vy * 4);
      gl.uniform1f(u.uHover, hover);
      gl.uniform1f(u.uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!hovering && hover < 0.004) {
        teardown();
        return;
      }
      raf = requestAnimationFrame(draw);
    };

    const toLocal = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovering = true;
      toLocal(e);
      if (!gl) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
        mouse.vx = mouse.vy = 0;
        if (!setup()) return;
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") toLocal(e);
    };
    const onLeave = () => {
      hovering = false;
    };
    // A click navigates: drop the GL layer now, so the shared-element morph captures the plain
    // image rather than a live canvas frozen mid-distortion.
    const onClick = () => {
      hovering = false;
      hover = 0;
      teardown();
    };

    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    return () => {
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
      teardown();
    };
  }, []);

  return (
    <div ref={ref} className={cn("distort", className)}>
      {children}
    </div>
  );
}
