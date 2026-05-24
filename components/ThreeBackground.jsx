"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.15, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearAlpha(0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const createWave = (color, yOffset, opacity) => {
      const geometry = new THREE.PlaneGeometry(16, 9, 56, 32);
      const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        wireframe: true
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = -0.92;
      mesh.position.y = yOffset;
      mesh.position.z = -1.2;
      mesh.userData.basePositions = Float32Array.from(geometry.attributes.position.array);
      group.add(mesh);
      return mesh;
    };

    const waves = [createWave(0x38bdf8, -0.55, 0.28), createWave(0x22d3ee, -0.1, 0.16)];
    const pointer = { x: 0, y: 0 };

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    container.addEventListener("pointermove", handlePointerMove);
    resize();

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      group.rotation.y += (pointer.x * 0.08 - group.rotation.y) * 0.025;
      group.rotation.x += (-pointer.y * 0.04 - group.rotation.x) * 0.025;

      waves.forEach((wave, waveIndex) => {
        const positions = wave.geometry.attributes.position;
        const base = wave.userData.basePositions;

        for (let i = 0; i < positions.count; i += 1) {
          const ix = i * 3;
          const x = base[ix];
          const y = base[ix + 1];
          const z =
            Math.sin(x * 0.9 + elapsed * (0.8 + waveIndex * 0.18)) * 0.16 +
            Math.cos(y * 1.25 + elapsed * 0.65) * 0.12;

          positions.setXYZ(i, x, y, z);
        }

        positions.needsUpdate = true;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      waves.forEach((wave) => {
        wave.geometry.dispose();
        wave.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />;
}
