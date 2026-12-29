'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface WebGLNdviTerrainProps {
  /** 18 values (6x3 grid) representing NDVI canopy health 0..1 */
  ndviGrid: number[];
  meanNdvi: string;
}

/**
 * Interactive 3D WebGL Topographic NDVI Terrain Mesh for Smart Krishi Sahayak.
 * Smoothly morphs vertex elevation and acid-lime contour color whenever the user
 * switches crop sectors. Drag to orbit.
 */
export default function WebGLNdviTerrain({ ndviGrid, meanNdvi }: WebGLNdviTerrainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<number[]>(ndviGrid);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    gridRef.current = ndviGrid;
  }, [ndviGrid]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const id = window.setTimeout(() => setWebglFailed(true), 0);
      return () => window.clearTimeout(id);
    }

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 180;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 2.55, 4.1);
    camera.lookAt(0, -0.15, 0);

    const root = new THREE.Group();
    root.rotation.y = -0.35;
    scene.add(root);

    const segX = 24;
    const segZ = 16;
    const planeGeo = new THREE.PlaneGeometry(3.8, 2.4, segX, segZ);
    planeGeo.rotateX(-Math.PI / 2);

    const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
    const vertexCount = posAttr.count;
    const colors = new Float32Array(vertexCount * 3);
    const targetHeights = new Float32Array(vertexCount);
    const currentHeights = new Float32Array(vertexCount);

    planeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const terrainMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.92,
    });
    const terrain = new THREE.Mesh(planeGeo, terrainMat);
    root.add(terrain);

    // Subtle solid base shadow plane under terrain
    const baseGeo = new THREE.PlaneGeometry(3.8, 2.4);
    baseGeo.rotateX(-Math.PI / 2);
    const baseMesh = new THREE.Mesh(
      baseGeo,
      new THREE.MeshBasicMaterial({
        color: 0x161613,
        transparent: true,
        opacity: 0.65,
      })
    );
    baseMesh.position.y = -0.25;
    root.add(baseMesh);

    const sampleGrid = (u: number, v: number, g: number[]) => {
      const gx = Math.max(0, Math.min(5, u * 5));
      const gz = Math.max(0, Math.min(2, v * 2));
      const x0 = Math.floor(gx);
      const z0 = Math.floor(gz);
      const x1 = Math.min(5, x0 + 1);
      const z1 = Math.min(2, z0 + 1);
      const fx = gx - x0;
      const fz = gz - z0;
      const a = g[z0 * 6 + x0] ?? 0.6;
      const b = g[z0 * 6 + x1] ?? 0.6;
      const c = g[z1 * 6 + x0] ?? 0.6;
      const d = g[z1 * 6 + x1] ?? 0.6;
      return (a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz;
    };

    const lowCol = new THREE.Color(0x283812);
    const midCol = new THREE.Color(0x7cb518);
    const highCol = new THREE.Color(0xc8ff3d);
    const tmpCol = new THREE.Color();

    const updateTargets = () => {
      const g = gridRef.current;
      for (let i = 0; i < vertexCount; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const u = (x + 1.9) / 3.8;
        const v = (z + 1.2) / 2.4;
        const val = sampleGrid(u, v, g);
        targetHeights[i] = (val - 0.35) * 1.45;
      }
    };
    updateTargets();

    let isDragging = false;
    let lastX = 0;
    let targetYaw = -0.35;
    let currentYaw = -0.35;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetYaw += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
    };
    const onUp = () => {
      isDragging = false;
    };
    const onResize = () => {
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 180;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    let visible = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      raf = 0;
      if (!visible) return;
      updateTargets();
      const t = clock.getElapsedTime();

      if (!isDragging) targetYaw += 0.0025;
      currentYaw += (targetYaw - currentYaw) * 0.08;
      root.rotation.y = currentYaw;

      const colorAttr = planeGeo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < vertexCount; i++) {
        const wave = Math.sin(t * 1.2 + i * 0.14) * 0.025;
        currentHeights[i] += (targetHeights[i] + wave - currentHeights[i]) * 0.1;
        posAttr.setY(i, currentHeights[i]);

        const norm = Math.max(0, Math.min(1, (currentHeights[i] + 0.1) / 0.85));
        if (norm < 0.5) tmpCol.copy(lowCol).lerp(midCol, norm * 2);
        else tmpCol.copy(midCol).lerp(highCol, (norm - 0.5) * 2);
        colorAttr.setXYZ(i, tmpCol.r, tmpCol.g, tmpCol.b);
      }
      posAttr.needsUpdate = true;
      colorAttr.needsUpdate = true;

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
      { threshold: 0.05 }
    );
    io.observe(container);

    raf = requestAnimationFrame(tick);
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      terrainMat.dispose();
      baseGeo.dispose();
      (baseMesh.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8E8E] mb-2">
        <span>3D NDVI TOPOGRAPHY</span>
        <span className="text-[#C8FF3D] tabular-nums">MEAN {meanNdvi}</span>
      </div>
      <div
        ref={containerRef}
        aria-label="Interactive 3D NDVI canopy terrain mesh"
        className="w-full h-[140px] sm:h-[155px] cursor-grab active:cursor-grabbing select-none"
      />
    </div>
  );
}
