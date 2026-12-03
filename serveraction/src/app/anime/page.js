
"use client";

import { useEffect, useRef } from "react";
import { animate, createTimer, stagger } from "animejs";
import * as THREE from "three";
import { getInstances } from "animejs/adapters/three";

export default function Animation() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Three.js renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Scene and camera
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      50,
      width / height,
      0.01,
      100
    );

    camera.position.set(0, 0, 1.5);
    scene.add(camera);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(2, 3, 4);
    scene.add(light);

    // Cube grid
    const gridSize = 6;
    const cellSize = 2 / gridSize;
    const spread = ((gridSize - 1) / 2) * cellSize;

    const geometry = new THREE.BoxGeometry(
      cellSize,
      cellSize,
      cellSize
    );

    const material = new THREE.MeshLambertMaterial({
      color: 0xffffff,
    });

    const mesh = new THREE.InstancedMesh(
      geometry,
      material,
      gridSize ** 3
    );

    scene.add(mesh);

    // Anime.js Three adapter
    const instances = getInstances(mesh);

    const palette = [
      "#ff0000",
      "#ff8800",
      "#ffff00",
      "#00ff00",
      "#0088ff",
      "#8000ff",
      "#ff00aa",
    ];

    const gridAxis = (axis, span = spread) =>
      stagger([-span, span], {
        grid: [gridSize, gridSize, gridSize],
        axis,
      });

    // Rotate complete mesh
    const rotationAnimation = animate(mesh, {
      rotateY: 360,
      rotateX: 360,
      duration: 24000,
      loop: true,
      ease: "linear",
    });

    // Animate individual cubes
    const cubeAnimation = animate(instances, {
      color: palette,
      x: [gridAxis("x", spread * 0.25), gridAxis("x")],
      y: [gridAxis("y", spread * 0.25), gridAxis("y")],
      z: [gridAxis("z", spread * 0.25), gridAxis("z")],
      scale: [0.1, 0.25, 0.1],
      delay: stagger([0, 3000], {
        grid: [gridSize, gridSize, gridSize],
        from: "center",
        reversed: true,
      }),
      duration: 2000,
      loopDelay: 500,
      loop: true,
      alternate: true,
      ease: "inOutQuad",
    });

    // Render animation
    const renderTimer = createTimer({
      onUpdate: () => {
        renderer.render(scene, camera);
      },
    });

    // Cleanup
    return () => {
      rotationAnimation.cancel();
      cubeAnimation.cancel();
      renderTimer.pause();

      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-5">
      <h1 className="mb-4 text-center text-3xl font-bold text-white">
        Anime.js + Three.js
      </h1>

      <div
        ref={containerRef}
        className="box  h-screen w-screen max-w-4xl overflow-hidden rounded-2xl"
      />
    </div>
  );
}
