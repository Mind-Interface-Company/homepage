"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { C, line, mount, solid } from "./stage";

type Mode = "look" | "imagine";

// 10–20 positions: [name, inclination from the top of the head, azimuth from the nose] in degrees.
const SITES: [string, number, number][] = [
  ["Fp1", 72, -18], ["Fp2", 72, 18], ["F7", 72, -54], ["F8", 72, 54],
  ["T7", 72, -90], ["T8", 72, 90], ["P7", 72, -126], ["P8", 72, 126],
  ["O1", 72, -162], ["O2", 72, 162], ["F3", 50, -40], ["F4", 50, 40],
  ["C3", 36, -90], ["C4", 36, 90], ["P3", 50, -140], ["P4", 50, 140],
];
const LINKS = [
  ["Fp1", "Fp2"], ["Fp1", "F7"], ["F7", "T7"], ["T7", "P7"], ["P7", "O1"], ["O1", "O2"],
  ["O2", "P8"], ["P8", "T8"], ["T8", "F8"], ["F8", "Fp2"], ["Fp1", "F3"], ["F3", "C3"],
  ["C3", "P3"], ["P3", "O1"], ["Fp2", "F4"], ["F4", "C4"], ["C4", "P4"], ["P4", "O2"],
  ["C3", "T7"], ["C4", "T8"], ["F3", "F4"], ["C3", "C4"], ["P3", "P4"],
];
const ACTIVE: Record<Mode, string[]> = { look: ["O1", "O2", "P7", "P8"], imagine: ["C3", "C4"] };
const VIEW: Record<Mode, [number, number]> = { look: [0.1, Math.PI + 0.5], imagine: [1.05, 0.2] };

const Y0 = 0.15, A = 0.8, B = 0.9, ZS = 1.16;
const dir = (inc: number, az: number) => {
  const t = (inc * Math.PI) / 180, p = (az * Math.PI) / 180;
  return new THREE.Vector3(Math.sin(t) * Math.sin(p), Math.cos(t), Math.sin(t) * Math.cos(p));
};
const onHead = (d: THREE.Vector3, lift = 1) => new THREE.Vector3(A * d.x * lift, Y0 + B * d.y * lift, A * ZS * d.z * lift);

function profile() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i++) {
    const y = Y0 + B * Math.cos((i / 14) * (Math.PI / 2));
    pts.push(new THREE.Vector2(A * Math.sqrt(Math.max(0, 1 - ((y - Y0) / B) ** 2)), y));
  }
  for (let i = 1; i <= 8; i++) {
    const k = i / 8;
    pts.push(new THREE.Vector2(A - (A - 0.5) * (0.5 - 0.5 * Math.cos(k * Math.PI)), Y0 - k * 0.85));
  }
  pts.push(new THREE.Vector2(0.36, -0.95), new THREE.Vector2(0.34, -1.25), new THREE.Vector2(0.6, -1.5), new THREE.Vector2(1.25, -1.75));
  return pts.reverse();
}

export default function HeadScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("look");
  const state = useRef({ mode: "look" as Mode, picked: false, drag: 0 });
  state.current.mode = mode;

  useEffect(() => {
    const el = canvas.current!;
    const s = state.current;
    const discs = new Map<string, THREE.Group>();

    const m = mount(el, () => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      camera.position.set(0, 0.25, 6.2);
      camera.lookAt(0, -0.05, 0);
      const head = new THREE.Group();
      scene.add(head);

      // Head form: a white lathe with hairline rings and meridians.
      const prof = profile();
      const skin = new THREE.Mesh(
        new THREE.LatheGeometry(prof, 64),
        new THREE.MeshBasicMaterial({ color: C.white, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 })
      );
      const form = new THREE.Group();
      form.add(skin);
      prof.forEach((p, i) => {
        if (i % 2 || p.x < 0.02) return;
        const ring = Array.from({ length: 64 }, (_, j) => {
          const a = (j / 64) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * p.x, p.y, Math.sin(a) * p.x);
        });
        form.add(line(ring, C.line, true));
      });
      for (let j = 0; j < 16; j++) {
        const a = (j / 16) * Math.PI * 2;
        form.add(line(prof.map((p) => new THREE.Vector3(Math.cos(a) * p.x, p.y, Math.sin(a) * p.x)), C.line));
      }
      form.scale.z = ZS;
      head.add(form);

      const nose = solid(new THREE.ConeGeometry(0.11, 0.3, 4), C.white, C.line);
      nose.position.set(0, -0.12, A * ZS + 0.02);
      nose.rotation.x = Math.PI / 2 - 0.5;
      head.add(nose);

      // Headset: frame arcs and electrode discs.
      const dirs = new Map(SITES.map(([n, inc, az]) => [n, dir(inc, az)]));
      LINKS.forEach(([a, b]) => {
        const da = dirs.get(a)!, db = dirs.get(b)!;
        const pts = Array.from({ length: 13 }, (_, i) => onHead(da.clone().lerp(db, i / 12).normalize(), 1.035));
        head.add(line(pts, C.ink));
      });
      const up = new THREE.Vector3(0, 1, 0);
      SITES.forEach(([name]) => {
        const d = dirs.get(name)!;
        const disc = solid(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 28));
        disc.position.copy(onHead(d, 1.045));
        const n = new THREE.Vector3(d.x / A, d.y / B, d.z / (A * ZS)).normalize();
        disc.quaternion.setFromUnitVectors(up, n);
        head.add(disc);
        discs.set(name, disc);
      });

      const rot = { x: VIEW.look[0], y: VIEW.look[1] };
      return {
        scene,
        camera,
        resize: (w, h) => {
          camera.aspect = w / h;
          camera.position.z = w / h < 0.9 ? 7.6 : 6.2;
          camera.updateProjectionMatrix();
        },
        update: (t, dt) => {
          const [tx, ty] = VIEW[s.mode];
          const k = 1 - Math.exp(-dt * 2.2);
          rot.x += (tx - rot.x) * k;
          rot.y += (ty + s.drag - rot.y) * k;
          head.rotation.set(rot.x, rot.y, 0);
          discs.forEach((disc, name) => {
            const on = ACTIVE[s.mode].includes(name);
            (disc.userData.fill as THREE.MeshBasicMaterial).color.setHex(on ? C.accent : C.white);
            const target = on ? 1.3 : 1;
            disc.scale.setScalar(disc.scale.x + (target - disc.scale.x) * k * 2);
          });
        },
      };
    });

    let startX = 0, base = 0, down = false;
    const pd = (e: PointerEvent) => { down = true; startX = e.clientX; base = s.drag; el.setPointerCapture(e.pointerId); };
    const pm = (e: PointerEvent) => { if (down) s.drag = base + (e.clientX - startX) * 0.01; };
    const pu = () => { down = false; };
    el.addEventListener("pointerdown", pd);
    el.addEventListener("pointermove", pm);
    el.addEventListener("pointerup", pu);
    el.addEventListener("pointercancel", pu);
    return () => {
      el.removeEventListener("pointerdown", pd);
      el.removeEventListener("pointermove", pm);
      el.removeEventListener("pointerup", pu);
      el.removeEventListener("pointercancel", pu);
      m.dispose();
    };
  }, []);

  const pick = (v: Mode) => {
    state.current.picked = true;
    state.current.drag = 0;
    setMode(v);
  };

  return (
    <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
      <canvas
        ref={canvas}
        className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing md:aspect-[5/4]"
        role="img"
        aria-label="A head wearing a 16-electrode headset. The electrodes used for the selected mode are highlighted in orange."
      />
      <div>
        <h2 className="text-h1">What the headset picks up</h2>
        <p className="mt-4 max-w-md text-body-l text-muted">
          Sixteen electrodes rest on the scalp. Nothing is implanted. The headset listens for two
          things you can do on purpose, and you can drag the head around to see where each one
          comes from.
        </p>
        <div className="mt-8 grid gap-3" role="group" aria-label="Choose a signal">
          {(
            [
              ["look", "Look to select", "Four lights flicker at different speeds. The back of your brain copies the rhythm of the one you look at."],
              ["imagine", "Imagine to steer", "Imagine squeezing your left hand and the right side of your brain changes its rhythm. No muscle moves."],
            ] as [Mode, string, string][]
          ).map(([v, label, body]) => (
            <button
              key={v}
              type="button"
              aria-pressed={mode === v}
              onClick={() => pick(v)}
              className={`rounded-md border-[1.5px] p-5 text-left transition-colors ${mode === v ? "border-line-strong bg-raised" : "border-line hover:bg-raised"}`}
            >
              <span className="flex items-center gap-3 text-h2">
                <span className={`h-3 w-3 rounded-full ${mode === v ? "bg-accent" : "border-[1.5px] border-line-strong"}`} aria-hidden="true" />
                {label}
              </span>
              <span className="mt-1 block text-muted">{body}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
