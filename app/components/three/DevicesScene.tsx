"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { C, circle, line, mount, solid } from "./stage";

const ITEMS = ["Call for help", "Lights on", "Speak", "Move"];

function bell() {
  const g = new THREE.Group();
  const base = solid(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 40));
  base.position.y = -0.55;
  const dome = solid(new THREE.SphereGeometry(0.72, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2));
  dome.position.y = -0.49;
  [0.3, 0.55].forEach((h) => {
    const r = Math.sqrt(0.72 * 0.72 - h * h);
    const ring = circle(r, C.ink);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.49 + h;
    g.add(ring);
  });
  const button = solid(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 20));
  button.position.y = 0.3;
  g.add(base, dome, button);
  g.userData.lit = [dome, button];
  return g;
}

function lamp() {
  const g = new THREE.Group();
  const base = solid(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 36));
  base.position.y = -0.95;
  const stem = solid(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 10));
  stem.position.y = -0.38;
  const shade = solid(new THREE.CylinderGeometry(0.34, 0.78, 0.75, 40, 1, true));
  (shade.children[0] as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>).material.side = THREE.DoubleSide;
  shade.position.y = 0.5;
  g.add(base, stem, shade);
  g.userData.lit = [shade];
  return g;
}

function tablet() {
  const g = new THREE.Group();
  const body = solid(new THREE.BoxGeometry(1.8, 1.25, 0.09));
  const screen = solid(new THREE.BoxGeometry(1.56, 0.34, 0.02));
  screen.position.set(0, 0.36, 0.055);
  g.add(body, screen);
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 4; c++) {
      const key = solid(new THREE.BoxGeometry(0.33, 0.27, 0.02), C.raised);
      key.position.set(-0.615 + c * 0.41, 0.0 - r * 0.33, 0.055);
      g.add(key);
    }
  const stand = solid(new THREE.BoxGeometry(0.5, 0.9, 0.06));
  stand.position.set(0, -0.2, -0.3);
  stand.rotation.x = 0.5;
  g.add(stand);
  g.rotation.x = -0.25;
  const wrap = new THREE.Group();
  wrap.add(g);
  wrap.userData.lit = [screen];
  return wrap;
}

function wheelchair() {
  const g = new THREE.Group();
  const lit: THREE.Group[] = [];
  [-0.56, 0.56].forEach((x) => {
    const wheel = solid(new THREE.TorusGeometry(0.66, 0.05, 6, 44), C.white, C.ink, 20);
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(x, -0.25, -0.1);
    g.add(wheel);
    lit.push(wheel);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      g.add(line([new THREE.Vector3(x, -0.25, -0.1), new THREE.Vector3(x, -0.25 + Math.sin(a) * 0.62, -0.1 + Math.cos(a) * 0.62)], C.line));
    }
    const caster = solid(new THREE.TorusGeometry(0.15, 0.04, 6, 20), C.white, C.ink, 20);
    caster.rotation.y = Math.PI / 2;
    caster.position.set(x * 0.8, -0.76, 0.75);
    g.add(caster);
    const arm = solid(new THREE.BoxGeometry(0.07, 0.06, 0.7));
    arm.position.set(x * 0.86, 0.28, 0.0);
    g.add(arm);
    const leg = solid(new THREE.BoxGeometry(0.05, 0.75, 0.05));
    leg.position.set(x * 0.8, -0.38, 0.58);
    leg.rotation.x = -0.35;
    g.add(leg);
  });
  const seat = solid(new THREE.BoxGeometry(0.95, 0.09, 0.85));
  seat.position.set(0, -0.05, 0.08);
  const back = solid(new THREE.BoxGeometry(0.95, 0.9, 0.08));
  back.position.set(0, 0.42, -0.36);
  back.rotation.x = -0.12;
  const foot = solid(new THREE.BoxGeometry(0.8, 0.05, 0.3));
  foot.position.set(0, -0.72, 0.78);
  g.add(seat, back, foot);
  g.scale.setScalar(0.92);
  g.userData.lit = [seat, back];
  return g;
}

export default function DevicesScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cells = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const m = mount(canvas.current!, () => {
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);
      const objs = [bell(), lamp(), tablet(), wheelchair()].map((o) => {
        const tilt = new THREE.Group();
        tilt.add(o);
        scene.add(tilt);
        return tilt;
      });
      let current = -1;
      return {
        scene,
        camera,
        resize: (w, h) => {
          camera.right = w;
          camera.bottom = -h;
          camera.updateProjectionMatrix();
          const box = wrap.current!.getBoundingClientRect();
          objs.forEach((o, i) => {
            const r = cells.current[i]!.getBoundingClientRect();
            o.position.set(r.left - box.left + r.width / 2, -(r.top - box.top + r.height / 2), 0);
            o.scale.setScalar(Math.min(r.width, r.height) * 0.34);
          });
        },
        update: (t) => {
          const idx = Math.floor(t / 2.2) % 4;
          if (idx !== current) {
            current = idx;
            setActive(idx);
          }
          objs.forEach((o, i) => {
            const on = i === idx;
            o.rotation.set(0.38, -0.6 + Math.sin(t * 0.5 + i) * 0.35, 0);
            (o.children[0].userData.lit as THREE.Group[]).forEach((p) =>
              (p.userData.fill as THREE.MeshBasicMaterial).color.setHex(on ? C.accent : C.white)
            );
          });
        },
      };
    });
    return () => m.dispose();
  }, []);

  return (
    <div ref={wrap} className="relative">
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {ITEMS.map((label, i) => (
          <li key={label}>
            <div ref={(el) => { cells.current[i] = el; }} className="aspect-square" />
            <p className={`mt-2 text-center text-h2 transition-colors ${active === i ? "text-accent-ink" : "text-ink"}`}>
              {label}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
