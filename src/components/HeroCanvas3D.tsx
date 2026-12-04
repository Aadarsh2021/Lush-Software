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
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(4.6, 3.6, 5.4);
    camera.lookAt(0, 0.1, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x818cf8, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const accentLight = new THREE.DirectionalLight(0xf97316, 1.6);
    accentLight.position.set(-5, 2, -4);
    scene.add(accentLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle isometric architectural floor grid
    const grid = new THREE.GridHelper(7.5, 14, 0x4338ca, 0x1e243b);
    grid.position.y = -1.55;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.45;
    rootGroup.add(grid);

    const disposables: { dispose: () => void }[] = [grid.geometry];

    // Helper to build an exploded 3D software layer slab with crisp glowing edge lines
    const createLayerSlab = (
      w: number,
      h: number,
      d: number,
      yPos: number,
      fillColor: number,
      edgeColor: number,
      opacity: number
    ) => {
      const layer = new THREE.Group();
      layer.position.y = yPos;

      const boxGeo = new THREE.BoxGeometry(w, h, d);
      const boxMat = new THREE.MeshStandardMaterial({
        color: fillColor,
        roughness: 0.25,
        metalness: 0.35,
        transparent: true,
        opacity,
      });
      const mesh = new THREE.Mesh(boxGeo, boxMat);
      layer.add(mesh);

      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: edgeColor,
        transparent: true,
        opacity: 0.9,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgesMat);
      layer.add(edges);

      disposables.push(boxGeo, boxMat, edgesGeo, edgesMat);
      return layer;
    };

    // Layer 1 (Bottom): Infrastructure & Database Core
    const infraLayer = createLayerSlab(3.2, 0.16, 2.4, -0.95, 0x1e1b4b, 0x6366f1, 0.78);
    rootGroup.add(infraLayer);

    // Layer 2 (Middle): API & Business Logic Engine
    const apiLayer = createLayerSlab(2.7, 0.16, 2.0, 0.0, 0x312e81, 0x38bdf8, 0.72);
    rootGroup.add(apiLayer);

    // Layer 3 (Top): UI / Storefront / Mobile Interface
    const uiLayer = createLayerSlab(2.2, 0.14, 1.6, 0.95, 0x4338ca, 0xfb923c, 0.68);
    rootGroup.add(uiLayer);

    // Floating 3D UI module blocks sitting on the top UI layer
    const uiBlock1 = createLayerSlab(0.85, 0.12, 0.55, 1.18, 0xf97316, 0xfed7aa, 0.92);
    uiBlock1.position.set(-0.48, 1.18, -0.25);
    rootGroup.add(uiBlock1);

    const uiBlock2 = createLayerSlab(0.75, 0.12, 0.95, 1.18, 0x38bdf8, 0xe0f2fe, 0.88);
    uiBlock2.position.set(0.55, 1.18, 0.15);
    rootGroup.add(uiBlock2);

    // Vertical data-flow connectors linking the 3 layers
    const pillarGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.9, 12);
    const pillarMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.45,
    });
    disposables.push(pillarGeo, pillarMat);

    const pillarCoords: [number, number][] = [
      [-0.9, -0.65],
      [0.9, -0.65],
      [-0.9, 0.65],
      [0.9, 0.65],
    ];
    for (const [px, pz] of pillarCoords) {
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(px, 0, pz);
      rootGroup.add(pillar);
    }

    // Traveling glowing data pulses along the 4 pillars
    const pulseGeo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    disposables.push(pulseGeo, pulseMat);
    const pulses = pillarCoords.map(([px, pz]) => {
      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      pulse.position.set(px, 0, pz);
      rootGroup.add(pulse);
      return pulse;
    });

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

      // Gentle exploded-stack breathing
      infraLayer.position.y = -0.95 + Math.sin(t * 1.1) * 0.04;
      apiLayer.position.y = 0.0 + Math.sin(t * 1.1 + 0.8) * 0.06;
      uiLayer.position.y = 0.95 + Math.sin(t * 1.1 + 1.6) * 0.08;
      uiBlock1.position.y = 1.18 + Math.sin(t * 1.1 + 1.6) * 0.08 + Math.sin(t * 1.8) * 0.03;
      uiBlock2.position.y = 1.18 + Math.sin(t * 1.1 + 1.6) * 0.08 + Math.cos(t * 1.6) * 0.03;

      // Data pulses flowing up/down between layers
      pulses.forEach((pulse, i) => {
        pulse.position.y = Math.sin(t * 2.0 + i * 1.4) * 0.88;
        pulse.rotation.y = t * 1.5;
      });

      // Smooth turntable + pointer parallax
      rootGroup.rotation.y = Math.sin(t * 0.25) * 0.28 + pointer.x * 0.45;
      rootGroup.rotation.x = -pointer.y * 0.16;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      for (const d of disposables) {
        d.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className="h-full w-full" />;
}
