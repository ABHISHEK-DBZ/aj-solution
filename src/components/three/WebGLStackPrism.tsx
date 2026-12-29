'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface WebGLStackPrismProps {
  activeTier: number | null;
  onSelectTier?: (index: number | null) => void;
}

const TIER_META = [
  { num: '01', name: 'VLSI', sub: 'RTL · GATE LOGIC · ASIC' },
  { num: '02', name: 'SYSTEMS', sub: 'MEMORY · KERNEL · I/O' },
  { num: '03', name: 'DATA', sub: 'VECTOR 1536D · GRAPHS' },
  { num: '04', name: 'AI', sub: 'QUANTIZED LLMS · RAG' },
  { num: '05', name: 'PRODUCTS', sub: 'REAL-TIME INTERFACES' },
];

/**
 * Generates a crisp, high-resolution architectural CanvasTexture for each 3D slab.
 */
function createLayerTexture(tierIndex: number, highlighted: boolean): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const meta = TIER_META[tierIndex];
  const bg = highlighted ? '#C8FF3D' : '#141411';
  const fg = highlighted ? '#0B0B0B' : '#F2F0EA';
  const accent = highlighted ? '#0B0B0B' : '#C8FF3D';
  const grid = highlighted ? 'rgba(11,11,11,0.14)' : 'rgba(242,240,234,0.08)';
  const subCol = highlighted ? 'rgba(11,11,11,0.72)' : 'rgba(242,240,234,0.55)';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural grid
  ctx.strokeStyle = grid;
  ctx.lineWidth = 1;
  for (let i = 32; i < size; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Outer etched border
  ctx.strokeStyle = highlighted ? '#0B0B0B' : 'rgba(200,255,61,0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, size - 36, size - 36);

  // Corner registration crosshairs
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  const marks = [
    [36, 36],
    [size - 36, 36],
    [36, size - 36],
    [size - 36, size - 36],
  ];
  marks.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(x + 10, y);
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x, y + 10);
    ctx.stroke();
  });

  // Unique circuit / blueprint graphic per tier
  ctx.strokeStyle = highlighted ? 'rgba(11,11,11,0.55)' : 'rgba(200,255,61,0.5)';
  ctx.fillStyle = highlighted ? 'rgba(11,11,11,0.16)' : 'rgba(200,255,61,0.14)';
  ctx.lineWidth = 2;

  if (tierIndex === 0) {
    // VLSI: concentric wafer die + pins
    ctx.strokeRect(150, 150, 212, 212);
    ctx.fillRect(190, 190, 132, 132);
    for (let i = 165; i <= 345; i += 30) {
      ctx.beginPath();
      ctx.moveTo(i, 120);
      ctx.lineTo(i, 150);
      ctx.moveTo(i, 362);
      ctx.lineTo(i, 392);
      ctx.moveTo(120, i);
      ctx.lineTo(150, i);
      ctx.moveTo(362, i);
      ctx.lineTo(392, i);
      ctx.stroke();
    }
  } else if (tierIndex === 1) {
    // SYSTEMS: cache memory bus lanes
    for (let r = 0; r < 4; r++) {
      ctx.fillRect(110, 165 + r * 52, 292, 28);
      ctx.strokeRect(110, 165 + r * 52, 292, 28);
    }
  } else if (tierIndex === 2) {
    // DATA: vector lattice nodes
    const pts = [
      [150, 200], [250, 150], [360, 210],
      [180, 320], [280, 260], [350, 340],
    ];
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      pts.slice(i + 1).forEach(([x2, y2]) => {
        ctx.moveTo(x, y);
        ctx.lineTo(x2, y2);
      });
    });
    ctx.stroke();
    ctx.fillStyle = accent;
    pts.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (tierIndex === 3) {
    // AI: attention matrix heatmap cells
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const w = (Math.sin(r * 1.4 + c * 2.1) * 0.5 + 0.5);
        ctx.fillStyle = highlighted
          ? `rgba(11,11,11,${(0.1 + w * 0.45).toFixed(2)})`
          : `rgba(200,255,61,${(0.08 + w * 0.55).toFixed(2)})`;
        ctx.fillRect(140 + c * 48, 148 + r * 44, 38, 34);
      }
    }
  } else {
    // PRODUCTS: clean wireframe layout
    ctx.strokeRect(110, 150, 292, 210);
    ctx.fillRect(126, 166, 260, 36);
    ctx.strokeRect(126, 218, 120, 126);
    ctx.strokeRect(262, 218, 124, 56);
    ctx.fillRect(262, 288, 124, 56);
  }

  // Crisp top-left tier number & title
  ctx.fillStyle = accent;
  ctx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(meta.num, 48, 84);

  ctx.fillStyle = fg;
  ctx.font = '700 44px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(meta.name, 98, 86);

  // Bottom technical subtitle
  ctx.fillStyle = subCol;
  ctx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(meta.sub, 48, size - 48);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Scrolltide-grade Interactive 3D Exploded 5-Tier Architecture Stack.
 * - Custom etched CanvasTexture blueprints on every slab
 * - Scroll-driven explode choreography (scroll through About smoothly separates tiers!)
 * - Properly framed camera so bottom/top slabs NEVER clip
 * - Clickable tier buttons & drag-to-orbit with double-click reset
 * - Full GPU & texture disposal on unmount
 */
export default function WebGLStackPrism({ activeTier, onSelectTier }: WebGLStackPrismProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const activeTierRef = useRef<number | null>(activeTier);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activeTierRef.current = activeTier;
  }, [activeTier]);

  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!container || !wrapper) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const id = window.setTimeout(() => setWebglFailed(true), 0);
      return () => window.clearTimeout(id);
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 430;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Generous framing so even fully exploded stack NEVER clips any edge!
    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 100);
    camera.position.set(0, 3.1, 9.2);
    camera.lookAt(0, -0.05, 0);

    const root = new THREE.Group();
    root.rotation.x = 0.2;
    root.rotation.y = -0.62;
    scene.add(root);

    // Crisp studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.95));
    const key = new THREE.DirectionalLight(0xffffff, 1.05);
    key.position.set(5, 8, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc8ff3d, 0.55);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    // Subtle architectural floor shadow ring
    const floorRingGeo = new THREE.RingGeometry(1.75, 1.78, 72);
    const floorRing = new THREE.Mesh(
      floorRingGeo,
      new THREE.MeshBasicMaterial({
        color: 0x0b0b0b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.14,
      })
    );
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = -2.05;
    root.add(floorRing);

    const floorDiscGeo = new THREE.CircleGeometry(1.75, 48);
    const floorDisc = new THREE.Mesh(
      floorDiscGeo,
      new THREE.MeshBasicMaterial({
        color: 0x0b0b0b,
        transparent: true,
        opacity: 0.045,
      })
    );
    floorDisc.rotation.x = Math.PI / 2;
    floorDisc.position.y = -2.06;
    root.add(floorDisc);

    // 5 Architectural Slabs with etched procedural textures
    const texturesToDispose: THREE.Texture[] = [];
    const slabs: {
      group: THREE.Group;
      sideMat: THREE.MeshStandardMaterial;
      topMat: THREE.MeshBasicMaterial;
      texNormal: THREE.CanvasTexture;
      texActive: THREE.CanvasTexture;
      wireMat: THREE.LineBasicMaterial;
    }[] = [];

    for (let i = 0; i < 5; i++) {
      const size = 2.75 - i * 0.1;
      const geo = new THREE.BoxGeometry(size, 0.14, size);

      const texNormal = createLayerTexture(i, false);
      const texActive = createLayerTexture(i, true);
      texturesToDispose.push(texNormal, texActive);

      const sideMat = new THREE.MeshStandardMaterial({
        color: 0x1e1e1a,
        metalness: 0.55,
        roughness: 0.35,
      });
      const topMat = new THREE.MeshBasicMaterial({ map: texNormal });
      const bottomMat = new THREE.MeshStandardMaterial({ color: 0x0f0f0d, roughness: 0.5 });

      const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat]);

      const wireMat = new THREE.LineBasicMaterial({
        color: 0x0b0b0b,
        transparent: true,
        opacity: 0.65,
      });
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), wireMat);
      mesh.add(wire);

      const g = new THREE.Group();
      g.add(mesh);
      g.position.y = (i - 2) * 0.5;
      root.add(g);

      slabs.push({ group: g, sideMat, topMat, texNormal, texActive, wireMat });
    }

    // 4 Corner Vertical Signal Bus Pillars + Dual Traveling Lime Packets
    const busMat = new THREE.LineBasicMaterial({
      color: 0x0b0b0b,
      transparent: true,
      opacity: 0.25,
    });
    const corners = [
      [-1.22, -1.22],
      [1.22, -1.22],
      [-1.22, 1.22],
      [1.22, 1.22],
    ];
    corners.forEach(([x, z]) => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -1.9, z),
        new THREE.Vector3(x, 1.9, z),
      ]);
      root.add(new THREE.Line(lineGeo, busMat));
    });

    const packetGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xc8ff3d });
    const packets = corners.map(([x, z], idx) => {
      const p = new THREE.Mesh(packetGeo, packetMat);
      p.position.set(x, 0, z);
      root.add(p);
      return { mesh: p, offset: idx * 0.25 };
    });

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const targetRot = { x: 0.2, y: -0.62 };
    const currentRot = { x: 0.2, y: -0.62 };
    let spreadCurrent = 0.52;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRot.y += (e.clientX - lastX) * 0.0085;
      targetRot.x = Math.max(-0.18, Math.min(0.85, targetRot.x + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };
    const onDbl = () => {
      targetRot.x = 0.2;
      targetRot.y = -0.62;
    };

    const onResize = () => {
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 430;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const colorSideActive = new THREE.Color(0xc8ff3d);
    const colorSideUpstream = new THREE.Color(0x0b0b0b);
    const colorSideRest = new THREE.Color(0x262622);

    let visible = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      raf = 0;
      if (!visible) return;

      const t = clock.getElapsedTime();
      const active = activeTierRef.current;

      // Scrolltide: compute smooth scroll progress through the stack card
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrollProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      // Peaks in exploded state around mid-screen!
      const waveExplode = Math.sin(scrollProgress * Math.PI);
      const targetSpread = active !== null ? 0.72 : 0.42 + waveExplode * 0.34;
      spreadCurrent += (targetSpread - spreadCurrent) * 0.08;

      if (!isDragging && !reduced) {
        targetRot.y += 0.002;
      }

      currentRot.x += (targetRot.x - currentRot.x) * 0.075;
      currentRot.y += (targetRot.y - currentRot.y) * 0.075;
      root.rotation.x = currentRot.x;
      root.rotation.y = currentRot.y;

      slabs.forEach((slab, i) => {
        const focusLift = active === i ? 0.14 : 0;
        const targetY = (i - 2) * spreadCurrent + focusLift;
        slab.group.position.y += (targetY - slab.group.position.y) * 0.1;

        const isActive = active === i;
        const targetMap = isActive ? slab.texActive : slab.texNormal;
        if (slab.topMat.map !== targetMap) {
          slab.topMat.map = targetMap;
          slab.topMat.needsUpdate = true;
        }

        const sideTarget = isActive
          ? colorSideActive
          : active !== null && i < active
          ? colorSideUpstream
          : colorSideRest;
        slab.sideMat.color.lerp(sideTarget, 0.12);
        slab.wireMat.color.setHex(isActive ? 0x0b0b0b : 0xc8ff3d);
        slab.wireMat.opacity = isActive ? 0.95 : 0.32;
      });

      packets.forEach(({ mesh, offset }) => {
        const phase = ((t * 0.5 + offset) % 1) * 3.8 - 1.9;
        mesh.position.y = phase;
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((en) => en.isIntersecting);
        if (visible && !raf) raf = requestAnimationFrame(tick);
        else if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    raf = requestAnimationFrame(tick);
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    container.addEventListener('dblclick', onDbl);
    window.addEventListener('resize', onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      container.removeEventListener('dblclick', onDbl);
      window.removeEventListener('resize', onResize);

      // Explicit GPU & texture disposal
      texturesToDispose.forEach((tex) => tex.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative w-full border border-[#0B0B0B]/15 bg-[#EAE8E1] p-6 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-[#0B0B0B]/12 pb-3 mb-5 text-[10px] text-[#52524C] uppercase tracking-wider">
          <span className="font-semibold text-[#0B0B0B]">ARCHITECTURE STACK // 5 LAYERS</span>
          <span>SILICON → UX</span>
        </div>
        <div className="flex flex-col-reverse gap-2.5 max-w-md mx-auto py-4">
          {TIER_META.map((tier, i) => {
            const isActive = activeTier === i;
            return (
              <button
                key={tier.num}
                type="button"
                onClick={() => onSelectTier?.(isActive ? null : i)}
                className={`flex items-center justify-between px-4 py-3 border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#C8FF3D] text-[#0B0B0B] border-[#0B0B0B] font-semibold'
                    : 'bg-[#141411] text-[#F2F0EA] border-[#0B0B0B] hover:border-[#C8FF3D]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={isActive ? 'text-[#0B0B0B]' : 'text-[#C8FF3D]'}>{tier.num}</span>
                  <span className="font-bold tracking-tight">{tier.name}</span>
                </span>
                <span className={`text-[10px] ${isActive ? 'text-[#0B0B0B]/75' : 'text-[#8E8E8E]'}`}>
                  {tier.sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className="relative w-full border border-[#0B0B0B]/15 bg-[#EAE8E1] overflow-hidden">
      {/* Crisp Architectural Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#0B0B0B]/12 font-mono text-[10px] text-[#52524C] uppercase tracking-wider bg-[#E4E1D8]">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#0B0B0B]" aria-hidden="true" />
          <span className="font-semibold text-[#0B0B0B]">
            3D EXPLODED STACK{' '}
            {activeTier !== null ? `// ${TIER_META[activeTier].num} ${TIER_META[activeTier].name}` : '// SCROLL & DRAG TO ORBIT'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {TIER_META.map((tier, i) => (
            <button
              key={tier.num}
              type="button"
              onClick={() => onSelectTier?.(activeTier === i ? null : i)}
              className={`px-2.5 py-1 border text-[10px] transition-colors cursor-pointer ${
                activeTier === i
                  ? 'bg-[#0B0B0B] text-[#C8FF3D] border-[#0B0B0B] font-semibold'
                  : 'border-[#0B0B0B]/20 text-[#52524C] hover:border-[#0B0B0B] hover:text-[#0B0B0B]'
              }`}
            >
              {tier.num}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        ref={containerRef}
        aria-label="Interactive 3D exploded 5-tier computing architecture stack"
        className="w-full h-[360px] sm:h-[440px] cursor-grab active:cursor-grabbing select-none"
      />

      {/* Minimal Bottom Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-[#0B0B0B]/12 font-mono text-[10px] text-[#52524C]">
        <span>
          {activeTier !== null
            ? `${TIER_META[activeTier].name} — ${TIER_META[activeTier].sub}`
            : 'DOUBLE-CLICK TO RESET VIEW'}
        </span>
        <span className="text-[#0B0B0B] font-medium">5 INTERLOCKED LAYERS</span>
      </div>
    </div>
  );
}
