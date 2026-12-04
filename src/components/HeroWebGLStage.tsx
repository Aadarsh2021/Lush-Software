'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroWebGLStage() {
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
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.3, 0.35, 7.6);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Volumetric purple + orange studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const purpleKey = new THREE.PointLight(0x6d5ef6, 18, 20);
    purpleKey.position.set(2.5, 2.8, 4.5);
    scene.add(purpleKey);

    const orangeRim = new THREE.PointLight(0xf36b21, 12, 18);
    orangeRim.position.set(-3.5, -2.0, 3.8);
    scene.add(orangeRim);

    const topDir = new THREE.DirectionalLight(0xffffff, 1.1);
    topDir.position.set(0, 6, 5);
    scene.add(topDir);

    const disposables: { dispose: () => void }[] = [];

    const createGlassPanel = (
      w: number,
      h: number,
      d: number,
      color: number,
      edgeColor: number,
      opacity: number
    ) => {
      const group = new THREE.Group();
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.22,
        metalness: 0.35,
        transparent: true,
        opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      const edgesGeo = new THREE.EdgesGeometry(geo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: edgeColor,
        transparent: true,
        opacity: 0.75,
      });
      group.add(new THREE.LineSegments(edgesGeo, edgesMat));
      disposables.push(geo, mat, edgesGeo, edgesMat);
      return group;
    };

    const stage = new THREE.Group();
    stage.rotation.y = -0.28;
    stage.rotation.x = 0.09;
    scene.add(stage);

    // 1. Layered Glass Browser Frame
    const browser = new THREE.Group();
    browser.position.set(-0.2, 0.05, 0);
    stage.add(browser);

    const browserBack = createGlassPanel(3.6, 2.35, 0.08, 0x241a33, 0x5145cd, 0.88);
    browser.add(browserBack);

    const topBar = createGlassPanel(3.6, 0.3, 0.1, 0x5145cd, 0x8177f2, 0.94);
    topBar.position.set(0, 1.02, 0.04);
    browser.add(topBar);

    const heroCard = createGlassPanel(1.65, 0.72, 0.07, 0x2f2342, 0x8177f2, 0.85);
    heroCard.position.set(-0.78, 0.28, 0.14);
    browser.add(heroCard);

    const ctaTile = createGlassPanel(0.88, 0.26, 0.09, 0xf36b21, 0xfdba74, 0.98);
    ctaTile.position.set(-1.16, -0.28, 0.22);
    browser.add(ctaTile);

    const previewPane = createGlassPanel(1.3, 1.02, 0.08, 0x35294d, 0xa5b4fc, 0.82);
    previewPane.position.set(0.88, 0.12, 0.16);
    browser.add(previewPane);

    const bottomXs = [-1.05, 0, 1.05];
    for (const bx of bottomXs) {
      const card = createGlassPanel(0.92, 0.52, 0.06, 0x20172e, 0x5145cd, 0.8);
      card.position.set(bx, -0.76, 0.12);
      browser.add(card);
    }

    // 2. Floating 3D Mobile Frame in Foreground
    const phone = new THREE.Group();
    phone.position.set(1.68, -0.35, 0.92);
    phone.rotation.y = -0.16;
    stage.add(phone);

    const phoneChassis = createGlassPanel(0.96, 1.88, 0.12, 0x140f1a, 0x8177f2, 0.96);
    phone.add(phoneChassis);

    const phoneTop = createGlassPanel(0.76, 0.24, 0.04, 0x5145cd, 0xc4bfff, 0.95);
    phoneTop.position.set(0, 0.65, 0.09);
    phone.add(phoneTop);

    const phoneBody = createGlassPanel(0.76, 0.62, 0.04, 0x271e38, 0x8177f2, 0.88);
    phoneBody.position.set(0, 0.12, 0.09);
    phone.add(phoneBody);

    const phoneAction = createGlassPanel(0.76, 0.24, 0.05, 0xf36b21, 0xfdba74, 0.98);
    phoneAction.position.set(0, -0.45, 0.1);
    phone.add(phoneAction);

    // 3. Floating UI Module Chips
    const chipA = createGlassPanel(0.62, 0.42, 0.08, 0x5145cd, 0xc4bfff, 0.9);
    chipA.position.set(-2.05, 1.05, 0.65);
    stage.add(chipA);

    const chipB = createGlassPanel(0.52, 0.52, 0.08, 0xf36b21, 0xfdba74, 0.92);
    chipB.position.set(-1.95, -0.92, 0.72);
    stage.add(chipB);

    // 4. Subtle 3D Particle Field
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xa5b4fc,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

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

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      browser.position.y = 0.05 + Math.sin(t * 1.1) * 0.06;
      phone.position.y = -0.35 + Math.cos(t * 1.25) * 0.09;
      chipA.position.y = 1.05 + Math.sin(t * 1.45 + 0.5) * 0.11;
      chipB.position.y = -0.92 + Math.cos(t * 1.35 + 1.1) * 0.11;
      chipB.rotation.z = Math.sin(t * 0.75) * 0.14;

      particles.rotation.y = t * 0.03 + pointer.x * 0.08;
      particles.rotation.x = -pointer.y * 0.05;

      stage.rotation.y = -0.28 + Math.sin(t * 0.35) * 0.08 + pointer.x * 0.28;
      stage.rotation.x = 0.09 - pointer.y * 0.16;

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
