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
  const grad = ctx.createRadialGradient(256, 256, 18, 256, 256, 245);
  grad.addColorStop(0, 'rgba(5, 3, 10, 0.78)');
  grad.addColorStop(0.45, 'rgba(14, 9, 24, 0.42)');
  grad.addColorStop(1, 'rgba(21, 19, 17, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlassSheenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
  grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.04)');
  grad.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
  grad.addColorStop(1, 'rgba(215, 185, 141, 0.08)');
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
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Closer camera framed for full-bleed right-side studio showcase
    const camera = new THREE.PerspectiveCamera(33, width / height, 0.1, 100);
    camera.position.set(0.12, 0.56, 5.55);
    camera.lookAt(0.12, 0.08, 0.12);

    // Warm studio lighting keeps the hardware polished and quietly premium.
    const ambient = new THREE.AmbientLight(0xf0e3d0, 0.38);
    scene.add(ambient);

    const studioKey = new THREE.DirectionalLight(0xffffff, 1.55);
    studioKey.position.set(3.2, 5.8, 4.8);
    studioKey.castShadow = true;
    studioKey.shadow.mapSize.set(1024, 1024);
    studioKey.shadow.camera.near = 1;
    studioKey.shadow.camera.far = 16;
    studioKey.shadow.camera.left = -3.5;
    studioKey.shadow.camera.right = 3.5;
    studioKey.shadow.camera.top = 3.5;
    studioKey.shadow.camera.bottom = -3.5;
    studioKey.shadow.bias = -0.0005;
    scene.add(studioKey);

    const champagneKey = new THREE.PointLight(0xc7a06b, 18, 16, 1.5);
    champagneKey.position.set(-2.9, 2.4, 3.6);
    scene.add(champagneKey);

    const bronzeRim = new THREE.PointLight(0x8f6240, 11, 14, 1.6);
    bronzeRim.position.set(3.4, -0.8, 2.4);
    scene.add(bronzeRim);

    const topRim = new THREE.DirectionalLight(0xe0c59d, 0.82);
    topRim.position.set(-2.5, 3.5, -4.0);
    scene.add(topRim);

    const disposables: { dispose: () => void }[] = [envTarget];

    const laptopTex = createLaptopScreenTexture(maxAnisotropy);
    const keyboardTex = createKeyboardTexture(maxAnisotropy);
    const phoneTex = createPhoneScreenTexture(maxAnisotropy);
    const shadowTex = createSoftShadowTexture();
    const sheenTex = createGlassSheenTexture();
    disposables.push(laptopTex, keyboardTex, phoneTex, shadowTex, sheenTex);

    const aluminumMat = new THREE.MeshPhysicalMaterial({
      color: 0x3a322b,
      metalness: 0.92,
      roughness: 0.2,
      clearcoat: 0.42,
      clearcoatRoughness: 0.2,
    });
    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x171512,
      metalness: 0.82,
      roughness: 0.34,
    });
    const darkGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x090807,
      metalness: 0.1,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const screenGlareMat = new THREE.MeshPhysicalMaterial({
      map: sheenTex,
      transparent: true,
      opacity: 0.48,
      roughness: 0.05,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      depthWrite: false,
    });
    disposables.push(aluminumMat, darkAnodizedMat, darkGlassMat, screenGlareMat);

    // ==================== 1. LAPTOP (16:10 MacBook Pro proportions) ====================
    const laptopGroup = new THREE.Group();
    const laptopBasePos = new THREE.Vector3(-0.36, -0.14, -0.2);
    const laptopBaseRot = new THREE.Euler(0.16, -0.34, 0.025);
    laptopGroup.position.copy(laptopBasePos);
    laptopGroup.rotation.copy(laptopBaseRot);
    scene.add(laptopGroup);

    // Unibody Base (3.60 x 2.30, thin sleek profile)
    const baseShape = createRoundedRectShape(3.6, 2.3, 0.13);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 4,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
    baseMesh.position.set(0, -0.45, 0.36);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    laptopGroup.add(baseMesh);
    disposables.push(baseGeo);

    // Keyboard & Force Touch trackpad deck cleanly seated on top surface (y = -0.434)
    const kbGeo = new THREE.PlaneGeometry(3.34, 2.08);
    const kbMat = new THREE.MeshStandardMaterial({
      map: keyboardTex,
      roughness: 0.52,
      metalness: 0.25,
    });
    const kbMesh = new THREE.Mesh(kbGeo, kbMat);
    kbMesh.rotation.x = -Math.PI / 2;
    kbMesh.position.set(0, -0.432, 0.36);
    kbMesh.receiveShadow = true;
    laptopGroup.add(kbMesh);
    disposables.push(kbGeo, kbMat);

    // Front thumb-scoop indentation
    const scoopGeo = new THREE.BoxGeometry(0.56, 0.026, 0.04);
    const scoopMesh = new THREE.Mesh(scoopGeo, darkAnodizedMat);
    scoopMesh.position.set(0, -0.452, 1.505);
    laptopGroup.add(scoopMesh);
    disposables.push(scoopGeo);

    // Side USB-C / MagSafe port cutouts on visible right edge
    const portGeo = new THREE.BoxGeometry(0.02, 0.018, 0.075);
    [-0.44, -0.26, -0.08].forEach((pz) => {
      const port = new THREE.Mesh(portGeo, darkAnodizedMat);
      port.position.set(1.805, -0.484, pz);
      laptopGroup.add(port);
    });
    disposables.push(portGeo);

    // Hinge clutch cylinder recessed cleanly at rear
    const hingeGeo = new THREE.CylinderGeometry(0.036, 0.036, 2.86, 24);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMesh = new THREE.Mesh(hingeGeo, darkAnodizedMat);
    hingeMesh.position.set(0, -0.455, -0.78);
    laptopGroup.add(hingeMesh);
    disposables.push(hingeGeo);

    // Lid pivot
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, -0.44, -0.78);
    lidPivot.rotation.x = -0.2; // ~101.5° natural open angle
    laptopGroup.add(lidPivot);

    // Thin machined aluminum lid (3.60 x 2.28)
    const lidShape = createRoundedRectShape(3.6, 2.28, 0.12);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.011,
      bevelSize: 0.011,
      bevelSegments: 4,
    });
    const lidMesh = new THREE.Mesh(lidGeo, aluminumMat);
    lidMesh.position.set(0, 1.14, -0.02);
    lidMesh.castShadow = true;
    lidPivot.add(lidMesh);
    disposables.push(lidGeo);

    // Thin black glass bezel
    const bezelShape = createRoundedRectShape(3.52, 2.2, 0.09);
    const bezelGeo = new THREE.ShapeGeometry(bezelShape);
    const bezelMesh = new THREE.Mesh(bezelGeo, darkGlassMat);
    bezelMesh.position.set(0, 1.14, 0.022);
    lidPivot.add(bezelMesh);
    disposables.push(bezelGeo);

    // Sharp 16:10 Retina display (thin 0.06 side/top bezels, 0.09 bottom chin)
    const screenGeo = new THREE.PlaneGeometry(3.4, 2.08);
    const screenMat = new THREE.MeshStandardMaterial({
      map: laptopTex,
      emissiveMap: laptopTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.62,
      roughness: 0.15,
      metalness: 0.04,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.155, 0.024);
    lidPivot.add(screenMesh);
    disposables.push(screenGeo, screenMat);

    // MacBook-style top camera notch & sapphire lens
    const notchGeo = new THREE.BoxGeometry(0.4, 0.056, 0.004);
    const notchMesh = new THREE.Mesh(notchGeo, darkGlassMat);
    notchMesh.position.set(0, 2.172, 0.026);
    lidPivot.add(notchMesh);

    const camGeo = new THREE.CircleGeometry(0.016, 16);
    const camMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const camMesh = new THREE.Mesh(camGeo, camMat);
    camMesh.position.set(0, 2.172, 0.029);
    lidPivot.add(camMesh);
    disposables.push(notchGeo, camGeo, camMat);

    // Laminated glass reflection sheen on laptop display
    const screenGlareMesh = new THREE.Mesh(screenGeo, screenGlareMat);
    screenGlareMesh.position.set(0, 1.155, 0.027);
    lidPivot.add(screenGlareMesh);

    // ==================== 2. SMARTPHONE (iPhone Pro proportions) ====================
    const phoneGroup = new THREE.Group();
    const phoneBasePos = new THREE.Vector3(1.18, -0.34, 1.14);
    const phoneBaseRot = new THREE.Euler(0.05, -0.26, -0.04);
    phoneGroup.position.copy(phoneBasePos);
    phoneGroup.rotation.copy(phoneBaseRot);
    scene.add(phoneGroup);

    const phoneShape = createRoundedRectShape(0.96, 1.98, 0.145);
    const phoneBodyGeo = new THREE.ExtrudeGeometry(phoneShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 4,
    });
    const phoneBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x2e283d,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.48,
      clearcoatRoughness: 0.16,
    });
    const phoneBody = new THREE.Mesh(phoneBodyGeo, phoneBodyMat);
    phoneBody.position.set(0, 0, -0.034);
    phoneBody.castShadow = true;
    phoneGroup.add(phoneBody);
    disposables.push(phoneBodyGeo, phoneBodyMat);

    // Side power & volume buttons
    const powerBtnGeo = new THREE.BoxGeometry(0.022, 0.22, 0.024);
    const powerBtn = new THREE.Mesh(powerBtnGeo, phoneBodyMat);
    powerBtn.position.set(0.495, 0.24, 0);
    phoneGroup.add(powerBtn);

    const volBtnGeo = new THREE.BoxGeometry(0.022, 0.13, 0.024);
    [0.34, 0.16].forEach((vy) => {
      const vb = new THREE.Mesh(volBtnGeo, phoneBodyMat);
      vb.position.set(-0.495, vy, 0);
      phoneGroup.add(vb);
    });
    disposables.push(powerBtnGeo, volBtnGeo);

    // Front glass bezel
    const phoneBezelShape = createRoundedRectShape(0.91, 1.93, 0.125);
    const phoneBezelGeo = new THREE.ShapeGeometry(phoneBezelShape);
    const phoneBezel = new THREE.Mesh(phoneBezelGeo, darkGlassMat);
    phoneBezel.position.set(0, 0, 0.051);
    phoneGroup.add(phoneBezel);
    disposables.push(phoneBezelGeo);

    // Sharp OLED display
    const phoneScreenShape = createRoundedRectShape(0.86, 1.87, 0.105);
    const phoneScreenGeo = new THREE.ShapeGeometry(phoneScreenShape);
    const posAttr = phoneScreenGeo.attributes.position;
    const uvArr = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      uvArr[i * 2] = (posAttr.getX(i) + 0.43) / 0.86;
      uvArr[i * 2 + 1] = (posAttr.getY(i) + 0.935) / 1.87;
    }
    phoneScreenGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));

    const phoneScreenMat = new THREE.MeshStandardMaterial({
      map: phoneTex,
      emissiveMap: phoneTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.66,
      roughness: 0.14,
      metalness: 0.04,
    });
    const phoneScreen = new THREE.Mesh(phoneScreenGeo, phoneScreenMat);
    phoneScreen.position.set(0, 0, 0.053);
    phoneGroup.add(phoneScreen);
    disposables.push(phoneScreenGeo, phoneScreenMat);

    // Phone glossy glass sheen
    const phoneGlare = new THREE.Mesh(phoneScreenGeo, screenGlareMat);
    phoneGlare.position.set(0, 0, 0.056);
    phoneGroup.add(phoneGlare);

    // ==================== 3. REAL SHADOWS & AMBIENT OCCLUSION ====================
    const shadowFloorGeo = new THREE.PlaneGeometry(12, 10);
    const shadowFloorMat = new THREE.ShadowMaterial({ opacity: 0.38 });
    const shadowFloor = new THREE.Mesh(shadowFloorGeo, shadowFloorMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.set(0, -1.42, 0.2);
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const laptopAoGeo = new THREE.PlaneGeometry(4.5, 3.1);
    const laptopAoMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const laptopAo = new THREE.Mesh(laptopAoGeo, laptopAoMat);
    laptopAo.rotation.x = -Math.PI / 2;
    laptopAo.position.set(-0.28, -1.41, 0.05);
    scene.add(laptopAo);

    const phoneAoGeo = new THREE.PlaneGeometry(1.5, 1.15);
    const phoneAoMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const phoneAo = new THREE.Mesh(phoneAoGeo, phoneAoMat);
    phoneAo.rotation.x = -Math.PI / 2;
    phoneAo.position.set(1.18, -1.41, 1.14);
    scene.add(phoneAo);
    disposables.push(
      shadowFloorGeo,
      shadowFloorMat,
      laptopAoGeo,
      laptopAoMat,
      phoneAoGeo,
      phoneAoMat
    );

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 500;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Initial explicit sizing call
    handleResize();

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

      const rawEnter = Math.min(1, elapsed / 1.0);
      const enter = 1 - Math.pow(1 - rawEnter, 3);
      const enterOffset = (1 - enter) * 0.35;

      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;

      // Subtle independent floating motion
      const laptopFloatY = Math.sin(elapsed * 1.05) * 0.045;
      const phoneFloatY = Math.sin(elapsed * 1.32 + 1.5) * 0.058;

      laptopGroup.position.set(
        laptopBasePos.x + curX * 0.035,
        laptopBasePos.y + laptopFloatY - enterOffset,
        laptopBasePos.z
      );
      laptopGroup.rotation.set(
        laptopBaseRot.x + curY * 0.05 + (1 - enter) * 0.1,
        laptopBaseRot.y + curX * 0.1 - (1 - enter) * 0.12,
        laptopBaseRot.z + Math.sin(elapsed * 0.65) * 0.008
      );

      phoneGroup.position.set(
        phoneBasePos.x + curX * 0.08,
        phoneBasePos.y + phoneFloatY - enterOffset * 1.2,
        phoneBasePos.z
      );
      phoneGroup.rotation.set(
        phoneBaseRot.x + curY * 0.08 + (1 - enter) * 0.12,
        phoneBaseRot.y + curX * 0.16 - (1 - enter) * 0.16,
        phoneBaseRot.z + Math.cos(elapsed * 0.8) * 0.012
      );

      laptopAoMat.opacity = 0.78 - laptopFloatY * 1.2;
      phoneAoMat.opacity = 0.7 - phoneFloatY * 1.2;

      champagneKey.intensity = 18 + Math.sin(elapsed * 0.85) * 2.2;
      bronzeRim.intensity = 11 + Math.cos(elapsed * 1.05) * 1.8;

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
