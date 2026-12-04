'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createKeyboardTexture,
  createLaptopScreenTexture,
  createPhoneScreenTexture,
} from '../utils/deviceScreenTextures';

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 240);
  grad.addColorStop(0, 'rgba(7, 4, 14, 0.72)');
  grad.addColorStop(0.5, 'rgba(20, 12, 36, 0.35)');
  grad.addColorStop(1, 'rgba(23, 17, 29, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroDeviceShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 490;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0.25, 0.55, 7.6);
    camera.lookAt(0.15, -0.05, 0);

    // Studio & Brand Lighting (#5145CD Purple + #F36B21 Orange)
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const studioKey = new THREE.DirectionalLight(0xf8f7ff, 1.5);
    studioKey.position.set(3.5, 5.5, 5.2);
    scene.add(studioKey);

    const purpleLight = new THREE.PointLight(0x5145cd, 22, 18, 1.6);
    purpleLight.position.set(-2.6, 2.2, 3.8);
    scene.add(purpleLight);

    const orangeLight = new THREE.PointLight(0xf36b21, 16, 16, 1.6);
    orangeLight.position.set(3.4, -1.3, 3.2);
    scene.add(orangeLight);

    const rimBack = new THREE.DirectionalLight(0x8d84f0, 1.1);
    rimBack.position.set(-3, 2, -4);
    scene.add(rimBack);

    const disposables: { dispose: () => void }[] = [envTarget];

    const laptopTex = createLaptopScreenTexture();
    const keyboardTex = createKeyboardTexture();
    const phoneTex = createPhoneScreenTexture();
    const shadowTex = createSoftShadowTexture();
    disposables.push(laptopTex, keyboardTex, phoneTex, shadowTex);

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x262133,
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    });
    const darkGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x09070f,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const screenGlareMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.055,
      roughness: 0.04,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      depthWrite: false,
    });
    disposables.push(chassisMat, darkGlassMat, screenGlareMat);

    // ==================== 1. LAPTOP ====================
    const laptopGroup = new THREE.Group();
    const laptopBasePos = new THREE.Vector3(-0.34, -0.06, -0.22);
    const laptopBaseRot = new THREE.Euler(0.18, -0.36, 0.03);
    laptopGroup.position.copy(laptopBasePos);
    laptopGroup.rotation.copy(laptopBaseRot);
    scene.add(laptopGroup);

    // Base chassis
    const baseShape = createRoundedRectShape(3.52, 2.34, 0.12);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
    baseMesh.position.set(0, -0.45, 0.35);
    laptopGroup.add(baseMesh);
    disposables.push(baseGeo);

    // Keyboard & Trackpad surface
    const kbGeo = new THREE.PlaneGeometry(3.26, 2.08);
    const kbMat = new THREE.MeshStandardMaterial({
      map: keyboardTex,
      roughness: 0.55,
      metalness: 0.25,
    });
    const kbMesh = new THREE.Mesh(kbGeo, kbMat);
    kbMesh.rotation.x = -Math.PI / 2;
    kbMesh.position.set(0, -0.432, 0.35);
    laptopGroup.add(kbMesh);
    disposables.push(kbGeo, kbMat);

    // Hinge barrel
    const hingeGeo = new THREE.CylinderGeometry(0.042, 0.042, 2.75, 20);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMat = new THREE.MeshStandardMaterial({
      color: 0x120e1a,
      metalness: 0.8,
      roughness: 0.3,
    });
    const hingeMesh = new THREE.Mesh(hingeGeo, hingeMat);
    hingeMesh.position.set(0, -0.46, -0.8);
    laptopGroup.add(hingeMesh);
    disposables.push(hingeGeo, hingeMat);

    // Lid pivot at hinge
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, -0.44, -0.8);
    lidPivot.rotation.x = -0.22; // ~103° open angle
    laptopGroup.add(lidPivot);

    const lidShape = createRoundedRectShape(3.52, 2.24, 0.11);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
    const lidMesh = new THREE.Mesh(lidGeo, chassisMat);
    lidMesh.position.set(0, 1.12, -0.024);
    lidPivot.add(lidMesh);
    disposables.push(lidGeo);

    // Bezel glass
    const bezelShape = createRoundedRectShape(3.42, 2.14, 0.08);
    const bezelGeo = new THREE.ShapeGeometry(bezelShape);
    const bezelMesh = new THREE.Mesh(bezelGeo, darkGlassMat);
    bezelMesh.position.set(0, 1.12, 0.025);
    lidPivot.add(bezelMesh);
    disposables.push(bezelGeo);

    // Laptop Screen
    const screenGeo = new THREE.PlaneGeometry(3.26, 2.02);
    const screenMat = new THREE.MeshStandardMaterial({
      map: laptopTex,
      emissiveMap: laptopTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.9,
      roughness: 0.16,
      metalness: 0.05,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.13, 0.027);
    lidPivot.add(screenMesh);
    disposables.push(screenGeo, screenMat);

    // Glossy glass reflection overlay on laptop screen
    const screenGlareMesh = new THREE.Mesh(screenGeo, screenGlareMat);
    screenGlareMesh.position.set(0, 1.13, 0.029);
    lidPivot.add(screenGlareMesh);

    // Camera dot on bezel
    const camGeo = new THREE.CircleGeometry(0.022, 16);
    const camMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const camMesh = new THREE.Mesh(camGeo, camMat);
    camMesh.position.set(0, 2.155, 0.028);
    lidPivot.add(camMesh);
    disposables.push(camGeo, camMat);

    // ==================== 2. SMARTPHONE ====================
    const phoneGroup = new THREE.Group();
    const phoneBasePos = new THREE.Vector3(1.36, -0.34, 1.08);
    const phoneBaseRot = new THREE.Euler(0.08, -0.45, -0.05);
    phoneGroup.position.copy(phoneBasePos);
    phoneGroup.rotation.copy(phoneBaseRot);
    scene.add(phoneGroup);

    const phoneShape = createRoundedRectShape(0.96, 1.98, 0.14);
    const phoneBodyGeo = new THREE.ExtrudeGeometry(phoneShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 4,
    });
    const phoneBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x352e45,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    });
    const phoneBody = new THREE.Mesh(phoneBodyGeo, phoneBodyMat);
    phoneBody.position.set(0, 0, -0.034);
    phoneGroup.add(phoneBody);
    disposables.push(phoneBodyGeo, phoneBodyMat);

    // Phone side power button
    const btnGeo = new THREE.BoxGeometry(0.024, 0.22, 0.025);
    const btnMesh = new THREE.Mesh(btnGeo, phoneBodyMat);
    btnMesh.position.set(0.495, 0.28, 0);
    phoneGroup.add(btnMesh);
    disposables.push(btnGeo);

    // Phone front dark glass bezel
    const phoneBezelShape = createRoundedRectShape(0.90, 1.92, 0.12);
    const phoneBezelGeo = new THREE.ShapeGeometry(phoneBezelShape);
    const phoneBezel = new THREE.Mesh(phoneBezelGeo, darkGlassMat);
    phoneBezel.position.set(0, 0, 0.051);
    phoneGroup.add(phoneBezel);
    disposables.push(phoneBezelGeo);

    // Phone OLED screen
    const phoneScreenShape = createRoundedRectShape(0.84, 1.85, 0.10);
    const phoneScreenGeo = new THREE.ShapeGeometry(phoneScreenShape);
    // Normalize UVs for ShapeGeometry so the canvas texture maps 0..1 cleanly
    const posAttr = phoneScreenGeo.attributes.position;
    const uvArr = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      uvArr[i * 2] = (posAttr.getX(i) + 0.42) / 0.84;
      uvArr[i * 2 + 1] = (posAttr.getY(i) + 0.925) / 1.85;
    }
    phoneScreenGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));

    const phoneScreenMat = new THREE.MeshStandardMaterial({
      map: phoneTex,
      emissiveMap: phoneTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.92,
      roughness: 0.14,
      metalness: 0.05,
    });
    const phoneScreen = new THREE.Mesh(phoneScreenGeo, phoneScreenMat);
    phoneScreen.position.set(0, 0, 0.053);
    phoneGroup.add(phoneScreen);
    disposables.push(phoneScreenGeo, phoneScreenMat);

    // Phone screen glossy glass layer
    const phoneGlare = new THREE.Mesh(phoneScreenGeo, screenGlareMat);
    phoneGlare.position.set(0, 0, 0.055);
    phoneGroup.add(phoneGlare);

    // ==================== 3. CONTACT SHADOWS ====================
    const laptopShadowGeo = new THREE.PlaneGeometry(4.4, 3.0);
    const laptopShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const laptopShadow = new THREE.Mesh(laptopShadowGeo, laptopShadowMat);
    laptopShadow.rotation.x = -Math.PI / 2;
    laptopShadow.position.set(-0.2, -1.48, 0.0);
    scene.add(laptopShadow);

    const phoneShadowGeo = new THREE.PlaneGeometry(1.6, 1.2);
    const phoneShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const phoneShadow = new THREE.Mesh(phoneShadowGeo, phoneShadowMat);
    phoneShadow.rotation.x = -Math.PI / 2;
    phoneShadow.position.set(1.36, -1.48, 1.08);
    scene.add(phoneShadow);
    disposables.push(laptopShadowGeo, laptopShadowMat, phoneShadowGeo, phoneShadowMat);

    // Responsive sizing
    const handleResize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 490;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        resizeObserver.disconnect();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    // Pointer tracking for subtle independent mouse-responsive 3D rotation
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      // Smooth cubic ease-out entrance over 1.05s
      const rawEnter = Math.min(1, elapsed / 1.05);
      const enter = 1 - Math.pow(1 - rawEnter, 3);
      const enterOffset = (1 - enter) * 0.45;

      // Damped mouse interpolation
      curX += (targetX - curX) * 0.055;
      curY += (targetY - curY) * 0.055;

      // Independent floating motion + subtle parallax
      const laptopFloatY = Math.sin(elapsed * 1.15) * 0.065;
      const phoneFloatY = Math.sin(elapsed * 1.45 + 1.4) * 0.08;

      laptopGroup.position.set(
        laptopBasePos.x + curX * 0.05,
        laptopBasePos.y + laptopFloatY - enterOffset,
        laptopBasePos.z
      );
      laptopGroup.rotation.set(
        laptopBaseRot.x + curY * 0.07 + (1 - enter) * 0.14,
        laptopBaseRot.y + curX * 0.14 - (1 - enter) * 0.18,
        laptopBaseRot.z + Math.sin(elapsed * 0.7) * 0.012
      );

      phoneGroup.position.set(
        phoneBasePos.x + curX * 0.11,
        phoneBasePos.y + phoneFloatY - enterOffset * 1.25,
        phoneBasePos.z
      );
      phoneGroup.rotation.set(
        phoneBaseRot.x + curY * 0.1 + (1 - enter) * 0.16,
        phoneBaseRot.y + curX * 0.22 - (1 - enter) * 0.22,
        phoneBaseRot.z + Math.cos(elapsed * 0.9) * 0.018
      );

      // Contact shadow breathing
      laptopShadowMat.opacity = 0.72 - laptopFloatY * 1.4;
      phoneShadowMat.opacity = 0.65 - phoneFloatY * 1.4;

      // Gentle studio lighting transitions
      purpleLight.intensity = 22 + Math.sin(elapsed * 0.9) * 3.5;
      orangeLight.intensity = 16 + Math.cos(elapsed * 1.1) * 2.5;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D showcase of a laptop displaying a business analytics dashboard and a smartphone displaying a mobile commerce app"
      className="h-full w-full select-none"
    />
  );
}
