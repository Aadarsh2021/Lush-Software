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

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.4, 0.4, 7.2);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Bright daylight studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const indigoFill = new THREE.DirectionalLight(0x4338ca, 0.7);
    indigoFill.position.set(-5, -2, 4);
    scene.add(indigoFill);

    const disposables: { dispose: () => void }[] = [];

    const createPanel = (
      w: number,
      h: number,
      d: number,
      fillColor: number,
      edgeColor: number,
      edgeOpacity = 0.85
    ) => {
      const group = new THREE.Group();
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat = new THREE.MeshStandardMaterial({
        color: fillColor,
        roughness: 0.35,
        metalness: 0.08,
      });
      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      const edgesGeo = new THREE.EdgesGeometry(geo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: edgeColor,
        transparent: true,
        opacity: edgeOpacity,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgesMat);
      group.add(edges);

      disposables.push(geo, mat, edgesGeo, edgesMat);
      return group;
    };

    const stageGroup = new THREE.Group();
    stageGroup.rotation.y = -0.26;
    stageGroup.rotation.x = 0.08;
    scene.add(stageGroup);

    // 1. Main 3D Desktop Browser Frame
    const browserGroup = new THREE.Group();
    browserGroup.position.set(-0.25, 0.05, 0);
    stageGroup.add(browserGroup);

    const browserBase = createPanel(3.5, 2.3, 0.1, 0xffffff, 0xcbd5e1, 0.9);
    browserGroup.add(browserBase);

    // Browser Top Nav Bar (Indigo)
    const browserHeader = createPanel(3.5, 0.34, 0.12, 0x4338ca, 0x3730a3, 0.9);
    browserHeader.position.set(0, 0.98, 0.02);
    browserGroup.add(browserHeader);

    // Browser Hero Headline Block (extruded forward)
    const heroBlock = createPanel(1.55, 0.65, 0.08, 0xf4f5fb, 0x94a3b8, 0.7);
    heroBlock.position.set(-0.75, 0.3, 0.11);
    browserGroup.add(heroBlock);

    // Browser Coral CTA Button (extruded further)
    const ctaBlock = createPanel(0.82, 0.24, 0.09, 0xea580c, 0xc2410c, 0.95);
    ctaBlock.position.set(-1.11, -0.22, 0.16);
    browserGroup.add(ctaBlock);

    // Browser Right Preview Card
    const previewCard = createPanel(1.25, 0.95, 0.08, 0xeef2ff, 0x6366f1, 0.65);
    previewCard.position.set(0.88, 0.14, 0.13);
    browserGroup.add(previewCard);

    // Browser Bottom 3 Feature Cards
    const cardXs = [-1.02, 0, 1.02];
    for (const cx of cardXs) {
      const miniCard = createPanel(0.9, 0.52, 0.07, 0xf8fafc, 0xcbd5e1, 0.85);
      miniCard.position.set(cx, -0.72, 0.1);
      browserGroup.add(miniCard);
    }

    // 2. Floating 3D Mobile Phone Frame (Responsive Design)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(1.55, -0.35, 0.85);
    phoneGroup.rotation.y = -0.15;
    stageGroup.add(phoneGroup);

    const phoneBody = createPanel(0.95, 1.85, 0.12, 0x0c0f1a, 0x1e243b, 0.95);
    phoneGroup.add(phoneBody);

    const phoneScreen = createPanel(0.82, 1.68, 0.03, 0xffffff, 0xe2e8f0, 0.8);
    phoneScreen.position.set(0, 0, 0.065);
    phoneGroup.add(phoneScreen);

    const phoneTopBar = createPanel(0.7, 0.22, 0.04, 0x4338ca, 0x3730a3, 0.9);
    phoneTopBar.position.set(0, 0.64, 0.09);
    phoneGroup.add(phoneTopBar);

    const phoneCard = createPanel(0.7, 0.52, 0.04, 0xf4f5fb, 0xcbd5e1, 0.85);
    phoneCard.position.set(0, 0.18, 0.09);
    phoneGroup.add(phoneCard);

    const phoneBtn = createPanel(0.7, 0.22, 0.04, 0x059669, 0x047857, 0.9);
    phoneBtn.position.set(0, -0.35, 0.09);
    phoneGroup.add(phoneBtn);

    // 3. Floating UI / Code Component Tiles
    const floatTileA = createPanel(0.65, 0.42, 0.08, 0xffffff, 0x4338ca, 0.85);
    floatTileA.position.set(-1.95, 1.05, 0.55);
    stageGroup.add(floatTileA);

    const floatTileB = createPanel(0.55, 0.55, 0.08, 0xf97316, 0xea580c, 0.9);
    floatTileB.position.set(-1.85, -0.95, 0.65);
    stageGroup.add(floatTileB);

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

      browserGroup.position.y = 0.05 + Math.sin(t * 1.1) * 0.06;
      phoneGroup.position.y = -0.35 + Math.cos(t * 1.25) * 0.09;
      floatTileA.position.y = 1.05 + Math.sin(t * 1.5 + 0.7) * 0.1;
      floatTileB.position.y = -0.95 + Math.cos(t * 1.4 + 1.1) * 0.1;
      floatTileB.rotation.z = Math.sin(t * 0.8) * 0.12;

      stageGroup.rotation.y = -0.26 + Math.sin(t * 0.4) * 0.08 + pointer.x * 0.25;
      stageGroup.rotation.x = 0.08 - pointer.y * 0.15;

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
