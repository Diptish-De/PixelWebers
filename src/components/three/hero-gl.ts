import {
  ACESFilmicToneMapping,
  AmbientLight,
  DirectionalLight,
  DynamicDrawUsage,
  Euler,
  Fog,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  PerspectiveCamera,
  Plane,
  PointLight,
  Quaternion,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { onIntroDone } from "@/components/motion/intro";

/*
 * The WebGL half of the hero, loaded on demand by hero-scene.tsx. Named imports (not the whole
 * `three` namespace) let the bundler drop the parts of three.js this scene never uses, which
 * matters most on phones, where parsing JavaScript is the slow part.
 */

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Mounts the subpixel field into `host`. Calls `onReady` once the first frame is on screen.
 * Returns a cleanup. Throws if WebGL is unavailable.
 */
export function mountScene(host: HTMLDivElement, onReady: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let width = Math.max(1, host.clientWidth);
  let height = Math.max(1, host.clientHeight);
  // Where the hero sits in the page, measured on resize so frames can read scrollY instead of
  // calling getBoundingClientRect, which forces a style and layout pass every frame.
  let hostTop = host.getBoundingClientRect().top + window.scrollY;
  const compact = width < 768;
  // Phones: the field drifts slowly, so 30fps looks the same and halves the work per second.
  const FRAME_MS = compact ? 1000 / 30 : 0;

  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 1.75));
  renderer.setSize(width, height);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = "hero-canvas";
  host.appendChild(canvas);

  const scene = new Scene();
  scene.fog = new Fog(0x050506, 16, 46);

  const camera = new PerspectiveCamera(compact ? 42 : 30, width / height, 0.1, 200);
  const camBase = new Vector3(0, -2.2, 21);
  const camTarget = new Vector3(0, 1.2, 0);

  // ─── The field ────────────────────────────────────────────────────────────
  const COLS = compact ? 20 : 40;
  const ROWS = compact ? 28 : 24;
  const PITCH = 1;
  const BAR_W = 0.235;
  const BAR_GAP = 0.055;
  const PIXELS = COLS * ROWS;
  const COUNT = PIXELS * 3;

  // At phone size a bar is a few pixels wide: one corner segment looks the same and has a third of the triangles.
  const geometry = new RoundedBoxGeometry(BAR_W, 0.8, 0.3, compact ? 1 : 2, 0.06);
  const emit = new Float32Array(COUNT * 3);
  const emitAttr = new InstancedBufferAttribute(emit, 3);
  emitAttr.setUsage(DynamicDrawUsage);
  geometry.setAttribute("aEmit", emitAttr);

  const material = new MeshStandardMaterial({ color: 0x1c1c24, metalness: 0.42, roughness: 0.4 });
  // Per-instance glow: each bar emits its own channel colour on top of standard lighting.
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 aEmit;\nvarying vec3 vEmit;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvEmit = aEmit;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vEmit;")
      .replace(
        "#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vEmit;",
      );
  };

  const mesh = new InstancedMesh(geometry, material, COUNT);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.frustumCulled = false;

  const field = new Group();
  field.rotation.set(compact ? -0.78 : -0.92, 0, compact ? 0.32 : 0.4);
  field.position.set(compact ? 0.5 : 3, compact ? 1.5 : 0.6, 0);
  field.add(mesh);
  scene.add(field);

  // Channel colours in linear light (slightly desaturated so they bloom under tone mapping).
  const CH = [
    [1.0, 0.09, 0.05],
    [0.05, 1.0, 0.42],
    [0.1, 0.24, 1.0],
  ];

  // Stable per-bar randomness for the assemble / explode choreography.
  const seed = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    seed[i * 4] = 0.35 + Math.random(); // depth
    seed[i * 4 + 1] = (Math.random() - 0.5) * 2; // rotation x
    seed[i * 4 + 2] = (Math.random() - 0.5) * 2; // rotation y
    seed[i * 4 + 3] = Math.random(); // timing
  }

  // ─── Light ────────────────────────────────────────────────────────────────
  scene.add(new AmbientLight(0xffffff, 0.22));
  const key = new DirectionalLight(0xe6e8ff, 1.6);
  key.position.set(-10, 14, 16);
  scene.add(key);
  const rim = new DirectionalLight(0xffffff, 0.5);
  rim.position.set(12, -8, 6);
  scene.add(rim);

  const orbiters = [0xff3b30, 0x2ee59d, 0x3d6bff].map((color) => {
    const light = new PointLight(color, 28, 16, 2);
    field.add(light);
    return light;
  });
  const lens = new PointLight(0xffffff, 26, 12, 2);
  field.add(lens);

  // ─── Input ────────────────────────────────────────────────────────────────
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const plane = new Plane();
  const hit = new Vector3();
  const normal = new Vector3();
  const pointer = { x: 0, y: 0, has: false, last: 0 };
  // Cursor position in grid units (column, row), eased.
  const lensAt = { c: COLS * 0.62, r: ROWS * 0.45 };
  const lensTo = { c: COLS * 0.62, r: ROWS * 0.45 };
  let lensPower = 0;

  const onPointer = (e: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    if (e.clientY < rect.top || e.clientY > rect.bottom) return;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointer.has = e.pointerType === "mouse";
    pointer.last = performance.now();
  };
  if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

  const projectPointer = () => {
    ndc.set(pointer.x, pointer.y);
    raycaster.setFromCamera(ndc, camera);
    normal.set(0, 0, 1).applyQuaternion(field.quaternion);
    plane.setFromNormalAndCoplanarPoint(normal, field.position);
    if (!raycaster.ray.intersectPlane(plane, hit)) return false;
    field.worldToLocal(hit);
    lensTo.c = hit.x / PITCH + (COLS - 1) / 2;
    lensTo.r = hit.y / PITCH + (ROWS - 1) / 2;
    return true;
  };

  // ─── Frame ────────────────────────────────────────────────────────────────
  const m = new Matrix4();
  const q = new Quaternion();
  const e3 = new Euler();
  const p3 = new Vector3();
  const s3 = new Vector3(1, 1, 1);
  const mat = mesh.instanceMatrix.array as Float32Array;

  let introStart: number | null = null;

  const render = (now: number, still = false) => {
    const t = still ? 6.5 : now / 1000;
    const assemble = still ? 1 : introStart === null ? 0 : clamp01((now - introStart) / 2600);

    // Scroll: 0 while the hero fills the screen, 1 once it has scrolled away.
    const away = still ? 0 : clamp01((window.scrollY - hostTop) / Math.max(1, height));

    camera.position.set(
      camBase.x + (pointer.has ? pointer.x * 0.9 : Math.sin(t * 0.21) * 0.5),
      camBase.y + (pointer.has ? pointer.y * 0.6 : Math.cos(t * 0.17) * 0.3) - away * 2,
      camBase.z - away * 7,
    );
    camera.lookAt(camTarget);
    camera.updateMatrixWorld();

    // Lens: follow the mouse; otherwise drift on a slow figure-eight.
    const idle = !pointer.has || now - pointer.last > 3200;
    if (!idle && projectPointer()) {
      lensPower += (1 - lensPower) * 0.08;
    } else {
      lensTo.c = COLS * (0.55 + 0.3 * Math.sin(t * 0.31));
      lensTo.r = ROWS * (0.5 + 0.28 * Math.sin(t * 0.47 + 1.3));
      lensPower += ((still ? 0.9 : 0.75) - lensPower) * 0.03;
    }
    const ease = still ? 1 : 0.11;
    lensAt.c += (lensTo.c - lensAt.c) * ease;
    lensAt.r += (lensTo.r - lensAt.r) * ease;

    const sigma = compact ? 2 : 2.5;
    const inv2s2 = 1 / (2 * sigma * sigma);
    const glowScale = assemble * (1 - away * 0.85);
    const scatter = 1 - easeOutCubic(assemble);
    const offX = (COLS - 1) / 2;
    const offY = (ROWS - 1) / 2;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // A slow plasma, split into three phase-shifted channels.
        const v =
          (Math.sin(c * 0.19 + t * 0.5) +
            Math.sin(r * 0.26 - t * 0.38) +
            Math.sin((c + r) * 0.12 + t * 0.27) +
            Math.sin(Math.hypot(c - COLS * 0.65, r - ROWS * 0.4) * 0.24 - t * 0.7)) *
          0.25;
        const dc = c - lensAt.c;
        const dr = r - lensAt.r;
        const lensF = Math.exp(-(dc * dc + dr * dr) * inv2s2) * lensPower;
        const scan = Math.pow(Math.max(0, Math.sin((c * 0.5 - r * 0.9) * 0.16 - t * 0.9)), 12);
        // Kept low on purpose: the field is a dark stage and the lens carries the light.
        const intensity = (0.006 + scan * 0.05 + lensF * 0.9) * glowScale;
        const wave = Math.sin(c * 0.3 + t * 0.9) * Math.sin(r * 0.24 + t * 0.6) * 0.12;
        const pi = r * COLS + c;

        for (let k = 0; k < 3; k++) {
          const i = pi * 3 + k;
          const ch = 0.5 + 0.5 * Math.sin(v * 3.2 + k * 2.094);
          const level = ch * ch;
          const glow = intensity * (0.35 + level * 1.4);
          emit[i * 3] = CH[k][0] * glow;
          emit[i * 3 + 1] = CH[k][1] * glow;
          emit[i * 3 + 2] = CH[k][2] * glow;

          const x = (c - offX) * PITCH + (k - 1) * (BAR_W + BAR_GAP);
          const y = (r - offY) * PITCH;
          let z = wave + lensF * (0.25 + level * 0.9) + scan * 0.12;
          const sd = seed[i * 4];
          const st = seed[i * 4 + 3];
          const lift = scatter * scatter * (3 + sd * 9) + away * away * sd * (10 + st * 14);
          z += lift;

          const spin = scatter * 1.6 + away * 2.2 * st;
          if (spin > 0.002) {
            e3.set(seed[i * 4 + 1] * spin, seed[i * 4 + 2] * spin, 0);
            q.setFromEuler(e3);
            p3.set(x, y, z);
            const sy = 1 + lensF * level * 0.18;
            s3.set(1, sy, 1);
            m.compose(p3, q, s3);
            m.toArray(mat, i * 16);
          } else {
            const o = i * 16;
            const sy = 1 + lensF * level * 0.18;
            mat[o] = 1; mat[o + 1] = 0; mat[o + 2] = 0; mat[o + 3] = 0;
            mat[o + 4] = 0; mat[o + 5] = sy; mat[o + 6] = 0; mat[o + 7] = 0;
            mat[o + 8] = 0; mat[o + 9] = 0; mat[o + 10] = 1; mat[o + 11] = 0;
            mat[o + 12] = x; mat[o + 13] = y; mat[o + 14] = z; mat[o + 15] = 1;
          }
        }
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    emitAttr.needsUpdate = true;

    // Coloured lights orbit the field; the lens light rides with the cursor.
    orbiters.forEach((light, k) => {
      const a = t * (0.16 + k * 0.05) + k * 2.1;
      light.position.set(Math.cos(a) * COLS * 0.32, Math.sin(a * 1.3) * ROWS * 0.3, 3.2);
      light.intensity = 26 * assemble;
    });
    lens.position.set((lensAt.c - offX) * PITCH, (lensAt.r - offY) * PITCH, 2.6);
    lens.intensity = 24 * lensPower * assemble;

    renderer.render(scene, camera);
  };

  // ─── Loop & lifecycle ─────────────────────────────────────────────────────
  let raf = 0;
  let lastFrame = 0;
  let inView = true;
  let started = false;
  let disposed = false;
  const ready = () => {
    if (host.dataset.ready) return;
    host.dataset.ready = "true";
    onReady();
  };
  const frame = (now: number) => {
    raf = 0;
    if (FRAME_MS && now - lastFrame < FRAME_MS - 4) {
      schedule();
      return;
    }
    lastFrame = now;
    render(now);
    ready();
    schedule();
  };
  const schedule = () => {
    if (!started || reduce || raf) return;
    // The first frame always renders, even off screen (a reload mid-page, a /#contact link):
    // the loader waits for it. After that the loop runs only while the hero is visible, and not
    // at all under the loader, so the main thread stays free for the page to load and hydrate.
    if (host.dataset.ready && (!inView || document.hidden || introStart === null)) return;
    raf = requestAnimationFrame(frame);
  };
  const stopIntro = reduce
    ? () => {}
    : onIntroDone(() => {
        introStart = performance.now();
        schedule();
      });
  const still = () => {
    render(performance.now(), true);
    ready();
  };

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) schedule();
  });
  io.observe(host);
  const onVisibility = () => schedule();
  document.addEventListener("visibilitychange", onVisibility);

  const ro = new ResizeObserver(() => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    hostTop = host.getBoundingClientRect().top + window.scrollY;
    if (w === width && h === height) return;
    width = w;
    height = h;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (reduce && started) still();
  });
  ro.observe(host);

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  // Where the browser can compile shaders in parallel (KHR_parallel_shader_compile), compile them
  // before the first frame without blocking the main thread: on phones that compile is a
  // noticeable stall inside the first render. Elsewhere compileAsync gains nothing (and three.js
  // warns), so the first frame compiles them as usual.
  const start = () => {
    if (disposed) return;
    started = true;
    if (reduce) still();
    else schedule();
  };
  if (renderer.extensions.has("KHR_parallel_shader_compile")) renderer.compileAsync(scene, camera).then(start, start);
  else start();

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    stopIntro();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointer);
    geometry.dispose();
    material.dispose();
    mesh.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    delete host.dataset.ready;
  };
}
