"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { C, mount, solid } from "./stage";

/** An open EEG board: graphite PCB, grey parts, and the amplifier chip in orange. */
export default function BoardScene() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const drag = { v: 0 };
    const m = mount(el, () => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      camera.position.set(0, 0, 9);
      const board = new THREE.Group();
      scene.add(board);

      const edge = 0x5a5d60;
      const pcb = solid(new THREE.BoxGeometry(4.2, 0.1, 3), 0x232527, C.ink);
      board.add(pcb);
      const put = (g: THREE.Group, x: number, z: number, h: number) => {
        g.position.set(x, 0.05 + h / 2, z);
        board.add(g);
        return g;
      };
      // The amplifier chip.
      const chip = put(solid(new THREE.BoxGeometry(0.95, 0.12, 0.95), C.accent, C.ink), -0.55, 0, 0.12);
      for (let i = 0; i < 8; i++)
        [-1, 1].forEach((s) => {
          put(solid(new THREE.BoxGeometry(0.05, 0.03, 0.14), C.line, edge), -0.55 - 0.39 + i * 0.111, s * 0.56, 0.03);
          put(solid(new THREE.BoxGeometry(0.14, 0.03, 0.05), C.line, edge), -0.55 + s * 0.56, -0.39 + i * 0.111, 0.03);
        });
      // Microcontroller, radio, regulators.
      put(solid(new THREE.BoxGeometry(0.7, 0.1, 0.7), C.raised, edge), 0.95, -0.55, 0.1);
      put(solid(new THREE.BoxGeometry(0.9, 0.16, 0.55), C.white, edge), 1.35, 0.8, 0.16);
      put(solid(new THREE.BoxGeometry(0.3, 0.1, 0.3), C.raised, edge), 0.35, 0.95, 0.1);
      put(solid(new THREE.BoxGeometry(0.3, 0.1, 0.3), C.raised, edge), -1.6, -1.0, 0.1);
      put(solid(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 20), C.raised, edge), 0.3, -1.05, 0.3);
      // Passives.
      for (let i = 0; i < 12; i++) put(solid(new THREE.BoxGeometry(0.12, 0.05, 0.06), C.line, edge), -1.75 + (i % 6) * 0.2, 0.75 + Math.floor(i / 6) * 0.18, 0.05);
      // Electrode header pins along the left edge, two rows of eight.
      for (let i = 0; i < 8; i++)
        [0, 1].forEach((r) => put(solid(new THREE.BoxGeometry(0.06, 0.34, 0.06), C.white, edge), -1.95 + r * 0.16, -0.77 + i * 0.22, 0.34));
      put(solid(new THREE.BoxGeometry(0.42, 0.08, 1.9), C.raised, edge), -1.87, 0, 0.08);
      // USB connector and mounting holes.
      put(solid(new THREE.BoxGeometry(0.5, 0.22, 0.6), C.line, edge), 1.9, -0.2, 0.22);
      [[-1.9, -1.3], [1.9, -1.3], [-1.9, 1.3], [1.9, 1.3]].forEach(([x, z]) =>
        put(solid(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 20), C.white, edge), x, z, 0.02)
      );

      return {
        scene,
        camera,
        resize: (w, h) => {
          camera.aspect = w / h;
          camera.position.z = w / h < 1 ? 11.5 : 9;
          camera.updateProjectionMatrix();
        },
        update: (t) => {
          board.rotation.set(0.95, 0, 0);
          board.rotateY(-0.55 + drag.v + Math.sin(t * 0.35) * 0.3);
          chip.scale.y = 1 + 0.25 * (0.5 + 0.5 * Math.sin(t * 3));
        },
      };
    });
    let sx = 0, base = 0, down = false;
    const pd = (e: PointerEvent) => { down = true; sx = e.clientX; base = drag.v; el.setPointerCapture(e.pointerId); };
    const pm = (e: PointerEvent) => { if (down) drag.v = base + (e.clientX - sx) * 0.01; };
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

  return (
    <canvas
      ref={canvas}
      className="aspect-[4/3] w-full cursor-grab touch-pan-y active:cursor-grabbing"
      role="img"
      aria-label="A 3D drawing of the open EEG board, with the amplifier chip highlighted in orange"
    />
  );
}
