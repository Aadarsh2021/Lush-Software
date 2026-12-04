'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 700;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 9);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Soft daylight studio lighting for matte-ceramic 3D forms
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x0e6b4e, 0.85);
    fillLight.position.set(-5, -3, 4);
    scene.add(fillLight);

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(3.4, 0.15, -1.5);

    // Smooth matte-ceramic torus knot in subtle Lush Jade tint
    const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.42, 140, 24);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xd6ebe3,
      roughness: 0.35,
      metalness: 0.08,
      transparent: true,
      opacity: 0.72,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Crisp floating accent spheres
    const sphereGeo = new THREE.SphereGeometry(0.28, 32, 32);
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x0c6b4e,
      roughness: 0.28,
      metalness: 0.12,
      transparent: true,
      opacity: 0.82,
    });
    const warmMat = new THREE.MeshStandardMaterial({
      color: 0xc84b24,
      roughness: 0.35,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    });

    const sphereA = new THREE.Mesh(sphereGeo, emeraldMat);
    sphereA.position.set(-2.3, 1.55, 0.6);
    sculptureGroup.add(sphereA);

    const sphereB = new THREE.Mesh(sphereGeo, warmMat);
    sphereB.scale.setScalar(0.68);
    sphereB.position.set(2.1, -1.45, 0.8);
    sculptureGroup.add(sphereB);

    scene.add(sculptureGroup);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      knotMesh.rotation.x = t * 0.16 + pointer.y * 0.28;
      knotMesh.rotation.y = t * 0.22 + pointer.x * 0.35;

      sphereA.position.y = 1.55 + Math.sin(t * 1.1) * 0.18;
      sphereB.position.y = -1.45 + Math.cos(t * 0.9) * 0.15;

      sculptureGroup.position.x = 3.4 + pointer.x * 0.35;
      sculptureGroup.position.y = 0.15 - pointer.y * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      sphereGeo.dispose();
      emeraldMat.dispose();
      warmMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
