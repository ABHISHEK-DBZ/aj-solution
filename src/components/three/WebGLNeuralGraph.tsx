'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface WebGLNeuralGraphProps {
  activeCluster: number | null;
}

/**
 * Interactive 3D Semantic Vector / Research Graph for the Research section.
 * Hovering any of the 4 research topic cards illuminates that cluster in acid-lime.
 * Drag to orbit.
 */
export default function WebGLNeuralGraph({ activeCluster }: WebGLNeuralGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const clusterRef = useRef<number | null>(activeCluster);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    clusterRef.current = activeCluster;
  }, [activeCluster]);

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

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 280;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const root = new THREE.Group();
    scene.add(root);

    // Deterministic seeded PRNG so graph topology is always crisp and reproducible
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // 4 Research cluster centroids matching the 4 cards
    const centroids = [
      new THREE.Vector3(-1.25, 0.65, 0.25),
      new THREE.Vector3(1.25, 0.65, -0.25),
      new THREE.Vector3(-1.15, -0.75, -0.2),
      new THREE.Vector3(1.15, -0.75, 0.2),
    ];

    const nodes: { pos: THREE.Vector3; cluster: number; mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
    const sphereGeo = new THREE.SphereGeometry(0.055, 10, 10);

    for (let c = 0; c < 4; c++) {
      for (let k = 0; k < 14; k++) {
        const p = centroids[c]
          .clone()
          .add(new THREE.Vector3((rand() - 0.5) * 1.35, (rand() - 0.5) * 1.0, (rand() - 0.5) * 1.2));
        const mat = new THREE.MeshBasicMaterial({
          color: k === 0 ? 0xc8ff3d : 0xf2f0ea,
          transparent: true,
          opacity: k === 0 ? 1 : 0.72,
        });
        const mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.position.copy(p);
        if (k === 0) mesh.scale.setScalar(1.6);
        root.add(mesh);
        nodes.push({ pos: p, cluster: c, mesh, mat });
      }
    }

    // Build hairline edges inside clusters and occasional cross-cluster bridges
    const edgeVerts: number[] = [];
    const edgeClusters: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = nodes[i].pos.distanceTo(nodes[j].pos);
        const same = nodes[i].cluster === nodes[j].cluster;
        if ((same && d < 0.95) || (!same && d < 1.35 && rand() < 0.22)) {
          edgeVerts.push(
            nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z,
            nodes[j].pos.x, nodes[j].pos.y, nodes[j].pos.z
          );
          edgeClusters.push([nodes[i].cluster, nodes[j].cluster]);
        }
      }
    }

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
    const edgeColors = new Float32Array((edgeVerts.length / 3) * 3);
    edgeGeo.setAttribute('color', new THREE.BufferAttribute(edgeColors, 3));

    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
    });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat);
    root.add(edges);

    const colLime = new THREE.Color(0xc8ff3d);
    const colAlab = new THREE.Color(0xf2f0ea);
    const colDim = new THREE.Color(0x3a3a35);

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const targetRot = { x: 0.15, y: 0 };
    const currentRot = { x: 0.15, y: 0 };

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRot.y += (e.clientX - lastX) * 0.009;
      targetRot.x = Math.max(-0.8, Math.min(0.8, targetRot.x + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };
    const onResize = () => {
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 280;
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
      const t = clock.getElapsedTime();
      const active = clusterRef.current;

      if (!isDragging) targetRot.y += 0.0028;
      currentRot.x += (targetRot.x - currentRot.x) * 0.07;
      currentRot.y += (targetRot.y - currentRot.y) * 0.07;
      root.rotation.x = currentRot.x;
      root.rotation.y = currentRot.y;

      nodes.forEach((n, idx) => {
        const isHit = active === null || n.cluster === active;
        const targetColor = active !== null && n.cluster === active ? colLime : isHit ? (idx % 14 === 0 ? colLime : colAlab) : colDim;
        n.mat.color.lerp(targetColor, 0.12);
        n.mat.opacity += ((isHit ? (active !== null ? 1 : 0.78) : 0.22) - n.mat.opacity) * 0.12;
        const pulse = active === n.cluster ? 1.25 + Math.sin(t * 4 + idx) * 0.15 : idx % 14 === 0 ? 1.45 : 1;
        n.mesh.scale.setScalar(n.mesh.scale.x + (pulse - n.mesh.scale.x) * 0.12);
      });

      const cAttr = edgeGeo.attributes.color as THREE.BufferAttribute;
      for (let e = 0; e < edgeClusters.length; e++) {
        const [a, b] = edgeClusters[e];
        const hit = active === null ? false : a === active && b === active;
        const partial = active === null ? false : a === active || b === active;
        const col = hit ? colLime : partial ? colAlab : active === null ? colAlab : colDim;
        const vi = e * 2;
        cAttr.setXYZ(vi, col.r, col.g, col.b);
        cAttr.setXYZ(vi + 1, col.r, col.g, col.b);
      }
      cAttr.needsUpdate = true;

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
      sphereGeo.dispose();
      nodes.forEach((n) => n.mat.dispose());
      edgeGeo.dispose();
      edgeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className="w-full border border-[#252522] bg-[#0B0B0B] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#252522] font-mono text-[10px] text-[#8E8E8E] uppercase tracking-wider">
        <span className="text-[#C8FF3D]">3D VECTOR TOPOLOGY</span>
        <span>{activeCluster !== null ? `CLUSTER 0${activeCluster + 1}` : 'DRAG TO ORBIT'}</span>
      </div>
      <div
        ref={containerRef}
        aria-label="Interactive 3D semantic research vector graph"
        className="w-full h-[250px] sm:h-[280px] cursor-grab active:cursor-grabbing select-none"
      />
    </div>
  );
}
