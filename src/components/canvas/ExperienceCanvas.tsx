'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  cyberNebulaVertexShader,
  cyberNebulaFragmentShader,
  signalLineVertexShader,
  signalLineFragmentShader,
  coreEnergyVertexShader,
  coreEnergyFragmentShader,
  particleGraphVertexShader,
  particleGraphFragmentShader,
  starDustVertexShader,
  starDustFragmentShader,
  gridFloorVertexShader,
  gridFloorFragmentShader,
} from './shaders';
import { soundEngine } from '@/audio/soundEngine';

interface ExperienceCanvasProps {
  scrollProgress: number; // 0.0 to 1.0
  activeScene: number;
  reducedMotion: boolean;
  theme?: 'dark' | 'light';
  onFpsUpdate?: (fps: number) => void;
}

export default function ExperienceCanvas({
  scrollProgress,
  activeScene,
  reducedMotion,
  theme = 'dark',
  onFpsUpdate,
}: ExperienceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(scrollProgress);
  progressRef.current = scrollProgress;

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const activeSceneRef = useRef(activeScene);
  activeSceneRef.current = activeScene;

  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020408, 0.018);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(0, 2, 22);

    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: false,
    });
    renderer.setClearColor(0x020408, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // MOUSE STATE
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // ==========================================
    // 1. PROCEDURAL CYBER NEBULA BACKGROUND DOME
    // ==========================================
    const nebulaGeo = new THREE.SphereGeometry(150, 32, 24);
    const nebulaUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uProgress: { value: 0 },
      uIsLight: { value: themeRef.current === 'light' ? 1.0 : 0.0 },
    };
    const nebulaMat = new THREE.ShaderMaterial({
      vertexShader: cyberNebulaVertexShader,
      fragmentShader: cyberNebulaFragmentShader,
      uniforms: nebulaUniforms,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const nebulaMesh = new THREE.Mesh(nebulaGeo, nebulaMat);
    scene.add(nebulaMesh);

    // ==========================================
    // 2. ARCHITECTURAL PERSPECTIVE HORIZON FLOOR GRID
    // ==========================================
    const gridGeo = new THREE.PlaneGeometry(160, 240, 1, 1);
    gridGeo.rotateX(-Math.PI / 2);

    const gridUniforms = {
      uTime: { value: 0 },
      uGridColor: { value: new THREE.Color(0x00e5ff) },
      uProgress: { value: 0 },
      uIsLight: { value: themeRef.current === 'light' ? 1.0 : 0.0 },
    };

    const gridMat = new THREE.ShaderMaterial({
      vertexShader: gridFloorVertexShader,
      fragmentShader: gridFloorFragmentShader,
      uniforms: gridUniforms,
      transparent: true,
      depthWrite: false,
    });

    // Lower Architectural Floor (clean perspective without ceiling obstruction)
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -4.5, -50);
    scene.add(gridMesh);

    // ==========================================
    // 3. 3D VOLUMETRIC STARDUST FIELD (1,800 PARTICLES)
    // ==========================================
    const dustCount = 1800;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSizes = new Float32Array(dustCount);
    const dustSpeeds = new Float32Array(dustCount);
    const dustTwinkles = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3 + 0] = (Math.random() - 0.5) * 80;
      dustPositions[i * 3 + 1] = (Math.random() - 0.25) * 45;
      dustPositions[i * 3 + 2] = Math.random() * -150 + 25;

      dustSizes[i] = Math.random() * 2.8 + 1.2;
      dustSpeeds[i] = Math.random() * 0.8 + 0.3;
      dustTwinkles[i] = Math.random();
    }

    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSizes, 1));
    dustGeo.setAttribute('aSpeed', new THREE.BufferAttribute(dustSpeeds, 1));
    dustGeo.setAttribute('aTwinkle', new THREE.BufferAttribute(dustTwinkles, 1));

    const dustUniforms = {
      uTime: { value: 0 },
      uIsLight: { value: themeRef.current === 'light' ? 1.0 : 0.0 },
    };

    const dustMat = new THREE.ShaderMaterial({
      vertexShader: starDustVertexShader,
      fragmentShader: starDustFragmentShader,
      uniforms: dustUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starDust = new THREE.Points(dustGeo, dustMat);
    scene.add(starDust);

    // ==========================================
    // 4. VOID ELECTRICAL SIGNAL LINE (Scene 01)
    // ==========================================
    const lineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -50),
      new THREE.Vector3(0, 0, -25),
      new THREE.Vector3(1.5, 0.5, -12),
      new THREE.Vector3(-1.5, -0.5, -4),
      new THREE.Vector3(0, 0, 5),
    ]);
    const linePoints = lineCurve.getPoints(120);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const speeds = new Float32Array(121).fill(1.2);
    const offsets = new Float32Array(121).map((_, i) => i / 121);
    lineGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    lineGeo.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 1));

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.85,
      linewidth: 2,
    });
    const voidLine = new THREE.Line(lineGeo, lineMat);
    scene.add(voidLine);

    // ==========================================
    // 5. DIGITAL LOGIC MONOLITHS & TRACES (Scene 02)
    // ==========================================
    const logicGroup = new THREE.Group();
    const gateLabels = ['AND', 'OR', 'NOT', 'NAND', 'MUX', 'REG'];
    const boxGeo = new THREE.BoxGeometry(1.6, 2.2, 0.4);
    const boxWireGeo = new THREE.EdgesGeometry(boxGeo);

    gateLabels.forEach((_, idx) => {
      const x = (idx % 3 - 1) * 6;
      const z = -Math.floor(idx / 3) * 8 - 4;
      const mesh = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({
          color: 0x040b15,
          transparent: true,
          opacity: 0.88,
        })
      );
      mesh.position.set(x, 0, z);

      const wireframe = new THREE.LineSegments(
        boxWireGeo,
        new THREE.LineBasicMaterial({
          color: 0x00e5ff,
          transparent: true,
          opacity: 0.75,
        })
      );
      mesh.add(wireframe);

      // Glowing circuit logic pin
      const pinGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8);
      const pinMat = new THREE.MeshBasicMaterial({ color: 0x00f5a0 });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0.9, 0, 0);
      mesh.add(pin);

      logicGroup.add(mesh);
    });
    scene.add(logicGroup);

    // ==========================================
    // 6. LIVING MORPHING PARTICLES (Scene 02 -> 03 -> 04)
    // ==========================================
    const particleCount = 750;
    const particleGeo = new THREE.BufferGeometry();
    const circuitPos = new Float32Array(particleCount * 3);
    const graphPos = new Float32Array(particleCount * 3);
    const corePos = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const cx = (Math.random() - 0.5) * 32;
      const cz = (Math.random() - 0.5) * 40;
      circuitPos[i * 3 + 0] = Math.round(cx / 1.5) * 1.5;
      circuitPos[i * 3 + 1] = -2.8 + (Math.random() > 0.85 ? 0.5 : 0);
      circuitPos[i * 3 + 2] = Math.round(cz / 1.5) * 1.5;

      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 8.5 + 2.5;
      graphPos[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      graphPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      graphPos[i * 3 + 2] = r * Math.cos(phi) - 10;

      const ringIdx = i % 4;
      const ringRadius = 1.8 + ringIdx * 1.4;
      const angle = (i / particleCount) * Math.PI * 8.0;
      corePos[i * 3 + 0] = Math.cos(angle) * ringRadius;
      corePos[i * 3 + 1] = (Math.sin(angle * 2) * 0.4) + (ringIdx - 1.5) * 0.5;
      corePos[i * 3 + 2] = Math.sin(angle) * ringRadius - 22;

      sizes[i] = Math.random() * 2.8 + 1.2;
      phases[i] = Math.random();
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(circuitPos, 3));
    particleGeo.setAttribute('aCircuitPos', new THREE.BufferAttribute(circuitPos, 3));
    particleGeo.setAttribute('aGraphPos', new THREE.BufferAttribute(graphPos, 3));
    particleGeo.setAttribute('aCorePos', new THREE.BufferAttribute(corePos, 3));
    particleGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uMorphProgress: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIsLight: { value: themeRef.current === 'light' ? 1.0 : 0.0 },
    };

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: particleGraphVertexShader,
      fragmentShader: particleGraphFragmentShader,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ==========================================
    // 7. GRAPH EDGE LINES
    // ==========================================
    const edgeCount = 180;
    const edgePositions = new Float32Array(edgeCount * 2 * 3);
    for (let e = 0; e < edgeCount; e++) {
      const idxA = Math.floor(Math.random() * (particleCount / 2));
      const idxB = Math.floor(Math.random() * (particleCount / 2));
      edgePositions[e * 6 + 0] = graphPos[idxA * 3];
      edgePositions[e * 6 + 1] = graphPos[idxA * 3 + 1];
      edgePositions[e * 6 + 2] = graphPos[idxA * 3 + 2];
      edgePositions[e * 6 + 3] = graphPos[idxB * 3];
      edgePositions[e * 6 + 4] = graphPos[idxB * 3 + 1];
      edgePositions[e * 6 + 5] = graphPos[idxB * 3 + 2];
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(edgePositions, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    scene.add(edgeLines);

    // ==========================================
    // 8. THE INTELLIGENCE CORE STRUCTURE (Scene 04)
    // ==========================================
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0, -22);

    const coreGeo = new THREE.IcosahedronGeometry(2.3, 4);
    const coreUniforms = {
      uTime: { value: 0 },
      uDistortion: { value: 0.3 },
      uGlowColor: { value: new THREE.Color(0x00e5ff) },
      uDarkColor: { value: new THREE.Color(0x020a16) },
      uFresnelPower: { value: 2.2 },
    };
    const coreShaderMat = new THREE.ShaderMaterial({
      vertexShader: coreEnergyVertexShader,
      fragmentShader: coreEnergyFragmentShader,
      uniforms: coreUniforms,
      transparent: true,
      wireframe: false,
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreShaderMat);
    coreGroup.add(coreSphere);

    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f5a0,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.04, 16, 80), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.03, 16, 90), ringMat1);
    ring2.rotation.x = Math.PI / 3;
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.03, 16, 100), ringMat1);
    ring3.rotation.y = Math.PI / 4;
    coreGroup.add(ring1, ring2, ring3);

    const rayGeo = new THREE.BufferGeometry();
    const rayPoints: number[] = [];
    for (let r = 0; r < 24; r++) {
      const angle = (r / 24) * Math.PI * 2;
      rayPoints.push(0, 0, 0);
      rayPoints.push(Math.cos(angle) * 6.5, Math.sin(angle * 3) * 1.5, Math.sin(angle) * 6.5);
    }
    rayGeo.setAttribute('position', new THREE.Float32BufferAttribute(rayPoints, 3));
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    const attentionRays = new THREE.LineSegments(rayGeo, rayMat);
    coreGroup.add(attentionRays);
    scene.add(coreGroup);

    // ==========================================
    // 9. LEXACORE ARCHITECTURAL ARCHIVE (Scene 06)
    // ==========================================
    const archiveGroup = new THREE.Group();
    archiveGroup.position.set(0, 0, -42);
    const docGeo = new THREE.PlaneGeometry(1.6, 2.4);
    const docWireGeo = new THREE.EdgesGeometry(docGeo);

    const docPlanes: THREE.Mesh[] = [];
    for (let d = 0; d < 32; d++) {
      const angle = (d / 32) * Math.PI * 2;
      const radius = 6.5 + (d % 3) * 1.8;
      const y = ((d % 5) - 2) * 1.5;
      const z = Math.sin(angle) * radius;
      const x = Math.cos(angle) * radius;

      const doc = new THREE.Mesh(
        docGeo,
        new THREE.MeshBasicMaterial({
          color: 0x050e1c,
          transparent: true,
          opacity: 0.8,
          side: THREE.DoubleSide,
        })
      );
      doc.position.set(x, y, z);
      doc.lookAt(0, y, 0);

      const wire = new THREE.LineSegments(
        docWireGeo,
        new THREE.LineBasicMaterial({
          color: d === 12 ? 0xff3b57 : 0x00e5ff,
          transparent: true,
          opacity: d === 12 ? 0.95 : 0.45,
        })
      );
      doc.add(wire);
      archiveGroup.add(doc);
      docPlanes.push(doc);
    }

    const privacyRingGeo = new THREE.CylinderGeometry(11, 11, 8, 32, 1, true);
    const privacyRingMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
    });
    const privacyWall = new THREE.Mesh(privacyRingGeo, privacyRingMat);
    archiveGroup.add(privacyWall);
    scene.add(archiveGroup);

    // ==========================================
    // 10. PRODUCT WORLD MONOLITHS (Scenes 07, 08, 09)
    // ==========================================
    const productGroup = new THREE.Group();
    productGroup.position.set(0, 0, -64);

    const phoneGeo = new THREE.BoxGeometry(2.0, 4.0, 0.2);
    const phoneMat = new THREE.MeshBasicMaterial({
      color: 0x050e1a,
      transparent: true,
      opacity: 0.92,
    });
    const phone = new THREE.Mesh(phoneGeo, phoneMat);
    phone.position.set(-4, 0.5, 0);
    phone.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(phoneGeo),
        new THREE.LineBasicMaterial({ color: 0x00f5a0, transparent: true, opacity: 0.8 })
      )
    );

    const waveRingGeo = new THREE.RingGeometry(1.6, 1.68, 48);
    const waveRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f5a0,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    const waveRing = new THREE.Mesh(waveRingGeo, waveRingMat);
    waveRing.rotation.x = Math.PI / 2;
    phone.add(waveRing);
    productGroup.add(phone);

    const terrainGeo = new THREE.PlaneGeometry(12, 12, 28, 28);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const elevation = Math.sin(vx * 0.6) * Math.cos(vz * 0.6) * 0.9 + Math.sin(vx * 1.5) * 0.3;
      posAttr.setY(i, elevation - 1.2);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.set(4, 0, 0);
    productGroup.add(terrain);
    scene.add(productGroup);

    // ==========================================
    // 11. THE CORRIDOR OF PORTALS (Scene 11)
    // ==========================================
    const corridorGroup = new THREE.Group();
    corridorGroup.position.set(0, 0, -88);
    for (let c = 0; c < 6; c++) {
      const archGeo = new THREE.RingGeometry(3.5, 3.65, 32);
      const archMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
      });
      const arch = new THREE.Mesh(archGeo, archMat);
      arch.position.set(0, 0, -c * 5);
      corridorGroup.add(arch);
    }
    scene.add(corridorGroup);

    // ==========================================
    // 12. FINAL CONVERGENCE MONOLITH (Scene 15)
    // ==========================================
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(0, 0, -118);

    const monoGeo = new THREE.CylinderGeometry(0.1, 4.5, 12, 6, 8, true);
    const monoMat = new THREE.MeshBasicMaterial({
      color: 0x00f5a0,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const monolith = new THREE.Mesh(monoGeo, monoMat);
    monolithGroup.add(monolith);
    scene.add(monolithGroup);

    // RESIZE LISTENER
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      nebulaUniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // RENDER LOOP
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsTimer = performance.now();

    const getCameraTarget = (p: number) => {
      const z = THREE.MathUtils.lerp(22, -122, p);
      let x = 0;
      let y = 1.6;

      if (p > 0.6 && p < 0.72) {
        x = Math.sin((p - 0.6) * 20.0) * 2.5;
        y = 1.8 + Math.cos((p - 0.6) * 15.0) * 0.8;
      } else if (p >= 0.72 && p < 0.82) {
        x = ((p - 0.72) / 0.1) < 0.5 ? -2.2 : 2.2;
        y = 1.4;
      } else {
        x = Math.sin(p * Math.PI * 4) * 0.6;
        y = 1.6 + Math.cos(p * Math.PI * 3) * 0.4;
      }

      return { x, y, z };
    };

    let lightFactor = themeRef.current === 'light' ? 1.0 : 0.0;

    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = (currentTime - lastTime) * 0.001;
      lastTime = currentTime;

      frameCount++;
      if (currentTime - fpsTimer >= 1000) {
        if (onFpsUpdate) {
          onFpsUpdate(Math.round((frameCount * 1000) / (currentTime - fpsTimer)));
        }
        frameCount = 0;
        fpsTimer = currentTime;
      }

      const p = progressRef.current;
      const isReduced = reducedMotionRef.current;

      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      const target = getCameraTarget(p);

      if (!isReduced) {
        camera.position.x += (target.x + mouse.x * 1.2 - camera.position.x) * 0.08;
        camera.position.y += (target.y + mouse.y * 0.8 - camera.position.y) * 0.08;
        camera.position.z += (target.z - camera.position.z) * 0.08;
        camera.lookAt(
          camera.position.x * 0.3,
          camera.position.y * 0.6 - 0.4,
          camera.position.z - 12
        );
      } else {
        camera.position.set(0, target.y, target.z);
        camera.lookAt(0, 0, target.z - 12);
      }

      const t = currentTime * 0.001;

      // Smooth light/dark mode interpolation
      const targetLight = themeRef.current === 'light' ? 1.0 : 0.0;
      lightFactor += (targetLight - lightFactor) * 0.08;

      nebulaUniforms.uIsLight.value = lightFactor;
      gridUniforms.uIsLight.value = lightFactor;
      dustUniforms.uIsLight.value = lightFactor;
      particleUniforms.uIsLight.value = lightFactor;

      const darkBg = new THREE.Color(0x020408);
      const lightBg = new THREE.Color(0xf4f6fb);
      const activeBg = darkBg.clone().lerp(lightBg, lightFactor);
      renderer.setClearColor(activeBg, 1);
      if (scene.fog) {
        scene.fog.color.copy(activeBg);
      }

      // Update nebula dome with camera tracking
      nebulaMesh.position.copy(camera.position);
      nebulaUniforms.uTime.value = t;
      nebulaUniforms.uMouse.value.set(mouse.x, mouse.y);
      nebulaUniforms.uProgress.value = p;

      // Update stardust
      dustUniforms.uTime.value = t;

      // Update grids
      gridUniforms.uTime.value = t;
      gridUniforms.uProgress.value = p;

      // Particle morphing
      particleUniforms.uTime.value = t;
      let morphP = 0;
      if (p > 0.2 && p <= 0.35) {
        morphP = (p - 0.2) / 0.15;
      } else if (p > 0.35) {
        morphP = 1.0 + Math.min((p - 0.35) / 0.15, 1.0);
      }
      particleUniforms.uMorphProgress.value = morphP;
      particleUniforms.uMouse.value.set(mouse.x, mouse.y);

      // Core rotations
      coreUniforms.uTime.value = t;
      coreGroup.rotation.y = t * 0.35;
      coreGroup.rotation.x = Math.sin(t * 0.2) * 0.2;
      ring1.rotation.z = t * 0.6;
      ring2.rotation.x = -t * 0.5;
      ring3.rotation.y = t * 0.4;

      privacyWall.rotation.y = -t * 0.15;
      docPlanes.forEach((doc, i) => {
        doc.position.y += Math.sin(t * 1.5 + i) * 0.003;
      });

      phone.rotation.y = Math.sin(t * 0.8) * 0.15 - 0.2;
      waveRing.scale.setScalar(1.0 + Math.sin(t * 4.0) * 0.08);
      terrain.rotation.y = t * 0.1;
      edgeMat.opacity = p >= 0.18 && p <= 0.5 ? 0.25 : 0.04;
      monolith.rotation.y = t * 0.4;

      soundEngine.modulateAtmosphere(p);

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      nebulaGeo.dispose();
      nebulaMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      coreGeo.dispose();
      coreShaderMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFpsUpdate]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020408]"
      aria-hidden="true"
    />
  );
}
