'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type ViewMode = 'scroll' | 'assembled' | 'exploded';

/**
 * Flagship Three.js WebGL VLSI SoC & HBM3E Package.
 * Features:
 * - Ceramic substrate with 80 instanced solder-ball micro-pads
 * - Translucent silicon interposer with etched routing wireframe
 * - Shader-driven 64-core central compute die (H-tree clock pulse + lithography grid)
 * - 4 stepped multi-tier HBM memory stacks
 * - Curved 3D CatmullRom data-bus conduits with traveling photon packets
 * - Outer degree-tick metrology ring + counter-rotating lime calibration arc
 * - Scroll-scrubbed exploded-view choreography (Scrolltide) + manual mode controls
 * - Full GPU disposal on unmount, DPR-capped, pauses when offscreen
 */
export default function WebGLSiliconCore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<ViewMode>('scroll');
  const [mode, setMode] = useState<ViewMode>('scroll');
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      const id = window.setTimeout(() => setWebglFailed(true), 0);
      return () => window.clearTimeout(id);
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 6.9);
    camera.lookAt(0, 0.05, 0);

    // Master assembly group
    const root = new THREE.Group();
    root.rotation.x = 0.38;
    root.rotation.y = -0.58;
    scene.add(root);

    // Studio three-point lighting
    scene.add(new THREE.AmbientLight(0xf2f0ea, 0.5));

    const keyLight = new THREE.DirectionalLight(0xf2f0ea, 1.5);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd8d6ce, 0.55);
    fillLight.position.set(-4, -3, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc8ff3d, 1.35);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // Sub-groups for clean vertical exploded-view animation
    const substrateGroup = new THREE.Group();
    const interposerGroup = new THREE.Group();
    const coreGroup = new THREE.Group();
    const hbmGroup = new THREE.Group();
    const busGroup = new THREE.Group();
    const ringGroup = new THREE.Group();
    root.add(substrateGroup, interposerGroup, coreGroup, hbmGroup, busGroup, ringGroup);

    // =========================================================
    // LAYER 0: Ceramic Substrate + 80 Instanced Micro Solder Balls
    // =========================================================
    const subGeo = new THREE.BoxGeometry(3.6, 0.16, 3.6);
    const subMat = new THREE.MeshStandardMaterial({
      color: 0x11110f,
      metalness: 0.78,
      roughness: 0.32,
    });
    const subMesh = new THREE.Mesh(subGeo, subMat);
    substrateGroup.add(subMesh);

    const subEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(subGeo),
      new THREE.LineBasicMaterial({ color: 0xf2f0ea, transparent: true, opacity: 0.28 })
    );
    substrateGroup.add(subEdge);

    // 80 solder balls under the substrate edge (visible when tilted / exploded!)
    const ballGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0xc8ff3d,
      emissive: 0x2a3b06,
      metalness: 0.85,
      roughness: 0.2,
    });
    const gridN = 9;
    const ballPositions: [number, number][] = [];
    for (let gx = 0; gx < gridN; gx++) {
      for (let gz = 0; gz < gridN; gz++) {
        // Leave slight center void for clean BGA pattern
        if (gx === 4 && gz === 4) continue;
        const x = -1.42 + (gx / (gridN - 1)) * 2.84;
        const z = -1.42 + (gz / (gridN - 1)) * 2.84;
        ballPositions.push([x, z]);
      }
    }
    const solderBalls = new THREE.InstancedMesh(ballGeo, ballMat, ballPositions.length);
    const dummy = new THREE.Object3D();
    ballPositions.forEach(([x, z], i) => {
      dummy.position.set(x, -0.14, z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      solderBalls.setMatrixAt(i, dummy.matrix);
    });
    solderBalls.instanceMatrix.needsUpdate = true;
    substrateGroup.add(solderBalls);

    // Perimeter metallic gold-lime lead pins
    const pinGeo = new THREE.BoxGeometry(0.11, 0.06, 0.22);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xf2f0ea,
      metalness: 0.9,
      roughness: 0.2,
    });
    const perSide = 12;
    const pins = new THREE.InstancedMesh(pinGeo, pinMat, perSide * 4);
    let pIdx = 0;
    const span = 3.1;
    for (let side = 0; side < 4; side++) {
      for (let i = 0; i < perSide; i++) {
        const off = -span / 2 + (i + 0.5) * (span / perSide);
        if (side === 0) {
          dummy.position.set(off, -0.02, -1.89);
          dummy.rotation.set(0, 0, 0);
        } else if (side === 1) {
          dummy.position.set(off, -0.02, 1.89);
          dummy.rotation.set(0, 0, 0);
        } else if (side === 2) {
          dummy.position.set(-1.89, -0.02, off);
          dummy.rotation.set(0, Math.PI / 2, 0);
        } else {
          dummy.position.set(1.89, -0.02, off);
          dummy.rotation.set(0, Math.PI / 2, 0);
        }
        dummy.updateMatrix();
        pins.setMatrixAt(pIdx++, dummy.matrix);
      }
    }
    pins.instanceMatrix.needsUpdate = true;
    substrateGroup.add(pins);

    // =========================================================
    // LAYER 1: Glass-Silicon Interposer Plate
    // =========================================================
    const interGeo = new THREE.BoxGeometry(2.95, 0.07, 2.95);
    const interMat = new THREE.MeshPhysicalMaterial({
      color: 0x191a16,
      metalness: 0.65,
      roughness: 0.18,
      transparent: true,
      opacity: 0.72,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
    });
    const interMesh = new THREE.Mesh(interGeo, interMat);
    interposerGroup.add(interMesh);

    const interWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(interGeo),
      new THREE.LineBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.6 })
    );
    interposerGroup.add(interWire);

    // Etched cross-trace lines on top of interposer
    const traceVerts: number[] = [];
    for (let i = -4; i <= 4; i++) {
      const k = i * 0.32;
      traceVerts.push(k, 0.04, -1.4, k, 0.04, 1.4);
      traceVerts.push(-1.4, 0.04, k, 1.4, 0.04, k);
    }
    const traceGeo = new THREE.BufferGeometry();
    traceGeo.setAttribute('position', new THREE.Float32BufferAttribute(traceVerts, 3));
    const traceLines = new THREE.LineSegments(
      traceGeo,
      new THREE.LineBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.18 })
    );
    interposerGroup.add(traceLines);

    // =========================================================
    // LAYER 2: Shader-Driven 64-Core Central Compute Die
    // =========================================================
    const dieUniforms = { uTime: { value: 0 } };
    const dieGeo = new THREE.BoxGeometry(1.48, 0.24, 1.48, 12, 2, 12);
    const dieMat = new THREE.ShaderMaterial({
      uniforms: dieUniforms,
      transparent: true,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          vec2 cellUv = fract(vPos.xz * 5.4);
          float gridLine = step(0.92, cellUv.x) + step(0.92, cellUv.y);
          gridLine = min(gridLine, 1.0);

          // Traveling radial clock-tree pulse from center of die
          float dist = length(vPos.xz);
          float ringWave = sin(dist * 9.5 - uTime * 3.0) * 0.5 + 0.5;
          float corePulse = smoothstep(0.76, 1.0, ringWave);

          // Active core highlight checker
          vec2 coreId = floor(vPos.xz * 5.4);
          float hash = fract(sin(dot(coreId, vec2(12.9898, 78.233))) * 43758.5453);
          float activeCore = step(0.72, sin(uTime * 1.8 + hash * 12.0));

          float topMask = smoothstep(0.55, 0.9, vNormal.y);
          float fresnel = pow(1.0 - max(0.0, abs(vNormal.z)), 2.6);

          vec3 base = vec3(0.052, 0.054, 0.048);
          vec3 lime = vec3(0.784, 1.0, 0.239);
          vec3 alab = vec3(0.949, 0.941, 0.918);

          vec3 col = base;
          col += lime * gridLine * topMask * (0.34 + corePulse * 0.56);
          col += lime * activeCore * topMask * 0.14;
          col += lime * corePulse * topMask * 0.12;
          col += alab * fresnel * 0.26;

          gl_FragColor = vec4(col, 0.96);
        }
      `,
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    coreGroup.add(dieMesh);

    const dieWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 0.255, 1.5)),
      new THREE.LineBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.95 })
    );
    coreGroup.add(dieWire);

    // Top bevel heatsink frame above compute die
    const capGeo = new THREE.BoxGeometry(0.92, 0.05, 0.92);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0b,
      metalness: 0.9,
      roughness: 0.18,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 0.16;
    coreGroup.add(capMesh);

    const capWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(capGeo),
      new THREE.LineBasicMaterial({ color: 0xf2f0ea, transparent: true, opacity: 0.45 })
    );
    capWire.position.copy(capMesh.position);
    coreGroup.add(capWire);

    // =========================================================
    // LAYER 3: 4 Multi-Tier Stepped HBM3E Memory Stacks
    // =========================================================
    const hbmCoords: [number, number][] = [
      [-1.08, -1.08],
      [1.08, -1.08],
      [-1.08, 1.08],
      [1.08, 1.08],
    ];
    const tierGeo = new THREE.BoxGeometry(0.56, 0.06, 0.56);
    const tierMat = new THREE.MeshStandardMaterial({
      color: 0x161613,
      metalness: 0.82,
      roughness: 0.24,
    });
    const tierEdgeGeo = new THREE.EdgesGeometry(tierGeo);
    const tierEdgeMat = new THREE.LineBasicMaterial({
      color: 0xc8ff3d,
      transparent: true,
      opacity: 0.7,
    });

    const hbmStacks: THREE.Group[] = [];
    hbmCoords.forEach(([x, z]) => {
      const stack = new THREE.Group();
      stack.position.set(x, 0, z);
      for (let t = 0; t < 3; t++) {
        const tier = new THREE.Mesh(tierGeo, tierMat);
        tier.position.y = t * 0.085;
        const w = new THREE.LineSegments(tierEdgeGeo, tierEdgeMat);
        tier.add(w);
        stack.add(tier);
      }
      hbmGroup.add(stack);
      hbmStacks.push(stack);
    });

    // =========================================================
    // LAYER 4: Curved 3D Data-Bus Conduits + Traveling Photons
    // =========================================================
    const busCurves: THREE.CatmullRomCurve3[] = [];
    const photonGeo = new THREE.SphereGeometry(0.036, 8, 8);
    const photonMat = new THREE.MeshBasicMaterial({ color: 0xc8ff3d });
    const photons: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number }[] = [];

    hbmCoords.forEach(([x, z], idx) => {
      const sx = x * 0.8;
      const sz = z * 0.8;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x * 0.42, 0.08, z * 0.42),
        new THREE.Vector3(sx * 0.75, 0.34, sz * 0.75),
        new THREE.Vector3(sx, 0.14, sz),
      ]);
      busCurves.push(curve);
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.012, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: 0xc8ff3d,
        transparent: true,
        opacity: 0.42,
      });
      busGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

      const p = new THREE.Mesh(photonGeo, photonMat);
      busGroup.add(p);
      photons.push({ mesh: p, curve, offset: idx * 0.25 });
    });

    // =========================================================
    // LAYER 5: Dual Precision Metrology Rings + Degree Ticks
    // =========================================================
    const outerRingGeo = new THREE.RingGeometry(2.58, 2.6, 128);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xf2f0ea,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.2,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI / 2;
    ringGroup.add(outerRing);

    // 48 radial degree tick marks
    const tickVerts: number[] = [];
    for (let i = 0; i < 48; i++) {
      const angle = (i / 48) * Math.PI * 2;
      const r0 = i % 4 === 0 ? 2.46 : 2.52;
      const r1 = 2.6;
      tickVerts.push(
        Math.cos(angle) * r0, 0, Math.sin(angle) * r0,
        Math.cos(angle) * r1, 0, Math.sin(angle) * r1
      );
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickVerts, 3));
    const tickLines = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({ color: 0xf2f0ea, transparent: true, opacity: 0.28 })
    );
    ringGroup.add(tickLines);

    const accentArc = new THREE.Mesh(
      new THREE.TorusGeometry(2.59, 0.015, 8, 80, Math.PI * 0.55),
      new THREE.MeshBasicMaterial({ color: 0xc8ff3d })
    );
    accentArc.rotation.x = Math.PI / 2;
    ringGroup.add(accentArc);

    const accentArc2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.008, 8, 64, Math.PI * 0.35),
      new THREE.MeshBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.55 })
    );
    accentArc2.rotation.x = Math.PI / 2;
    ringGroup.add(accentArc2);

    // =========================================================
    // Interaction + Scrolltide Scroll-Linked Exploded View
    // =========================================================
    const targetRot = { x: 0.38, y: -0.58 };
    const currentRot = { x: 0.38, y: -0.58 };
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let explodeCurrent = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        targetRot.y += (e.clientX - lastX) * 0.008;
        targetRot.x = Math.max(-0.25, Math.min(1.25, targetRot.x + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        pointerOffsetX = (e.clientX / window.innerWidth - 0.5) * 0.24;
        pointerOffsetY = (e.clientY / window.innerHeight - 0.5) * 0.16;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reduced) renderer.render(scene, camera);
    };

    let visible = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      raf = 0;
      if (!visible) return;

      const t = clock.getElapsedTime();
      dieUniforms.uTime.value = t;

      // Determine target explosion factor from mode or scroll progress
      let explodeTarget = 0;
      if (modeRef.current === 'exploded') {
        explodeTarget = 1;
      } else if (modeRef.current === 'assembled') {
        explodeTarget = 0;
      } else {
        // Scrolltide: scrub 0 → 1 as user scrolls through first 580px of hero
        explodeTarget = Math.min(1, Math.max(0, window.scrollY / 580));
      }
      explodeCurrent += (explodeTarget - explodeCurrent) * 0.08;

      if (!isDragging) {
        targetRot.y += 0.0018;
      }

      const tx = targetRot.x + pointerOffsetY + explodeCurrent * 0.14;
      const ty = targetRot.y + pointerOffsetX;
      currentRot.x += (tx - currentRot.x) * 0.065;
      currentRot.y += (ty - currentRot.y) * 0.065;

      root.rotation.x = currentRot.x;
      root.rotation.y = currentRot.y;
      root.position.y = Math.sin(t * 0.9) * 0.05;

      // Apply clean vertical exploded-view separation across all 5 layers
      substrateGroup.position.y = -0.32 - explodeCurrent * 0.56;
      interposerGroup.position.y = -0.05 - explodeCurrent * 0.08;
      coreGroup.position.y = 0.22 + explodeCurrent * 0.42;
      hbmGroup.position.y = 0.16 + explodeCurrent * 0.72;
      busGroup.position.y = 0.12 + explodeCurrent * 0.36;
      ringGroup.position.y = 0.02 + explodeCurrent * 0.14;

      hbmStacks.forEach((stack, i) => {
        stack.position.y = Math.sin(t * 1.4 + i * 1.57) * 0.04;
      });

      photons.forEach((ph) => {
        const u = (t * 0.48 + ph.offset) % 1;
        ph.curve.getPointAt(u, ph.mesh.position);
      });

      accentArc.rotation.z = t * 0.32;
      accentArc2.rotation.z = -t * 0.45;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(renderLoop);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((en) => en.isIntersecting);
        if (visible && !reduced && !raf) raf = requestAnimationFrame(renderLoop);
        else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    if (reduced) {
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(renderLoop);
    }

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      // Explicit GPU resource disposal (ui-ux-pro-max critical rule)
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      tierEdgeGeo.dispose();
      tierEdgeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className="relative w-full h-full flex flex-col">
      <div
        ref={containerRef}
        aria-label="Interactive 3D VLSI SoC processor die with scroll-linked exploded view"
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      />

      {/* Minimal inspection controls */}
      <div
        className="absolute bottom-2 right-2 z-20 flex items-center gap-1 bg-[#0B0B0B]/80 backdrop-blur-sm border border-[#252522] p-1 font-mono text-[10px]"
        role="group"
        aria-label="3D silicon model view mode"
      >
        {(['scroll', 'assembled', 'exploded'] as ViewMode[]).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === item}
            onClick={() => setMode(item)}
            className={`px-2 py-1 uppercase tracking-wider transition-colors cursor-pointer ${
              mode === item
                ? 'bg-[#C8FF3D] text-[#0B0B0B] font-semibold'
                : 'text-[#8E8E8E] hover:text-[#F2F0EA]'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
