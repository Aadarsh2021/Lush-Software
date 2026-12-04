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
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Rich studio lighting on dark stage
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const indigoLight = new THREE.DirectionalLight(0x818cf8, 2.4);
    indigoLight.position.set(4, 5, 5);
    scene.add(indigoLight);

    const coralLight = new THREE.DirectionalLight(0xf97316, 1.9);
    coralLight.position.set(-5, -3, 4);
    scene.add(coralLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 2.2, 18);
    rimLight.position.set(0, 3, 3);
    scene.add(rimLight);

    const group = new THREE.Group();

    // Sculptural glossy TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(1.28, 0.36, 160, 28);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      roughness: 0.2,
      metalness: 0.65,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Subtle wireframe halo ring
    const ringGeo = new THREE.TorusGeometry(2.25, 0.018, 16, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.38,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    group.add(ringMesh);

    // Orbiting accent spheres
    const sphereGeo = new THREE.SphereGeometry(0.16, 24, 24);
    const coralMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.25,
      metalness: 0.4,
    });
    const skyMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.25,
      metalness: 0.4,
    });

    const orbitSphere1 = new THREE.Mesh(sphereGeo, coralMat);
    const orbitSphere2 = new THREE.Mesh(sphereGeo, skyMat);
    orbitSphere2.scale.setScalar(0.72);
    group.add(orbitSphere1);
    group.add(orbitSphere2);

    scene.add(group);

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

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      knotMesh.rotation.x = t * 0.24 + pointer.y * 0.45;
      knotMesh.rotation.y = t * 0.34 + pointer.x * 0.55;

      ringMesh.rotation.z = t * 0.18;
      ringMesh.rotation.y = pointer.x * 0.25;

      orbitSphere1.position.set(Math.cos(t * 0.9) * 2.25, Math.sin(t * 0.9) * 0.85, Math.sin(t * 0.9) * 1.4);
      orbitSphere2.position.set(Math.cos(t * 0.9 + Math.PI) * 2.25, Math.sin(t * 0.9 + Math.PI) * 0.85, Math.sin(t * 0.9 + Math.PI) * 1.4);

      group.rotation.y = pointer.x * 0.2;
      group.rotation.x = -pointer.y * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      sphereGeo.dispose();
      coralMat.dispose();
      skyMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className="h-full w-full" />;
}
