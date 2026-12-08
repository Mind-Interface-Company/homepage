"use client";

import { useEffect, useRef, useState } from "react";

// Interactive .glb viewer for Updates posts. three.js is loaded only on posts
// that use it, and the scene only starts once it scrolls into view.
export default function Model3DViewer({ src, height = 420 }: { src: string; height?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let dispose = () => {};
    let started = false;

    const start = async () => {
      started = true;
      setState("loading");
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(el.clientWidth, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(35, el.clientWidth / height, 0.01, 1000);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotateSpeed = 0.8;

      let raf = 0;
      try {
        const gltf = await new GLTFLoader().loadAsync(src);
        const model = gltf.scene;
        const bbox = new THREE.Box3().setFromObject(model);
        const size = bbox.getSize(new THREE.Vector3()).length();
        const center = bbox.getCenter(new THREE.Vector3());
        model.position.sub(center);
        scene.add(model);
        camera.position.set(size * 0.6, size * 0.35, size * 0.9);
        camera.near = size / 100;
        camera.far = size * 100;
        camera.updateProjectionMatrix();
        controls.update();
        setState("ready");
      } catch {
        setState("error");
      }

      const loop = () => {
        controls.update();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();

      const onResize = () => {
        camera.aspect = el.clientWidth / height;
        camera.updateProjectionMatrix();
        renderer.setSize(el.clientWidth, height);
      };
      window.addEventListener("resize", onResize);

      dispose = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        controls.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !started) {
        io.disconnect();
        start();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      dispose();
    };
  }, [src, height]);

  return (
    <div
      ref={box}
      className="relative my-8 w-full cursor-grab overflow-hidden rounded-xl bg-raised active:cursor-grabbing"
      style={{ height }}
      role="img"
      aria-label="Interactive 3D model. Drag to rotate."
    >
      {state !== "ready" && (
        <span className="absolute inset-0 flex items-center justify-center font-mono text-sm text-muted">
          {state === "error" ? "Couldn't load the model" : "Loading 3D model…"}
        </span>
      )}
    </div>
  );
}
