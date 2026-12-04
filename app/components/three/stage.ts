import * as THREE from "three";

export const C = {
  ink: 0x18191a,
  line: 0xc9ccce,
  white: 0xffffff,
  raised: 0xf2f3f3,
  accent: 0xff4f00,
  data: 0x2e5f5b,
};

export type Built = {
  scene: THREE.Scene;
  camera: THREE.Camera;
  resize: (w: number, h: number) => void;
  update: (t: number, dt: number) => void;
  dispose?: () => void;
};

/** Mounts a three.js scene on a canvas: sizes to its box, renders only while visible, one static frame for reduced motion. */
export function mount(canvas: HTMLCanvasElement, build: (renderer: THREE.WebGLRenderer) => Built) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const built = build(renderer);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  let visible = false;
  let last = 0;

  const size = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    built.resize(w, h);
    if (reduce || !visible) frame(performance.now(), true);
  };
  const frame = (now: number, once = false) => {
    const t = now / 1000;
    const dt = Math.min(0.05, last ? t - last : 0.016);
    last = t;
    built.update(reduce ? 2 : t, reduce ? 1 : dt);
    renderer.render(built.scene, built.camera);
    if (!once && visible && !reduce) raf = requestAnimationFrame(frame);
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible && !reduce) raf = requestAnimationFrame(frame);
  });
  io.observe(canvas);
  size();

  return {
    redraw: () => frame(performance.now(), true),
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      built.dispose?.();
      renderer.dispose();
    },
  };
}

/** A flat-filled solid with graphite edges, like a line drawing. */
export function solid(geom: THREE.BufferGeometry, fill = C.white, edge = C.ink, threshold = 25) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: fill, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  g.add(new THREE.Mesh(geom, mat));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geom, threshold), new THREE.LineBasicMaterial({ color: edge })));
  g.userData.fill = mat;
  return g;
}

export function line(points: THREE.Vector3[], color = C.ink, closed = false) {
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({ color });
  return closed ? new THREE.LineLoop(geo, mat) : new THREE.Line(geo, mat);
}

export function circle(r: number, color = C.ink, n = 48) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0);
  });
  return line(pts, color, true);
}
