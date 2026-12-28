"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function CertificateBadge3D({ certificateCode }: { certificateCode: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gsap.fromTo(
      container,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
    );

    const width = container.clientWidth || 160;
    const height = container.clientHeight || 160;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.2;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = "";
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    const outerGeo = new THREE.TorusGeometry(1.15, 0.14, 16, 48);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.75,
      roughness: 0.25,
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    scene.add(outerRing);

    const coreGeo = new THREE.OctahedronGeometry(0.68, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      metalness: 0.65,
      roughness: 0.3,
    });
    const coreGem = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreGem);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      outerRing.rotation.y += 0.008;
      outerRing.rotation.x = Math.sin(Date.now() * 0.001) * 0.2;
      coreGem.rotation.y -= 0.014;
      coreGem.rotation.x += 0.006;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      outerGeo.dispose();
      outerMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        aria-label={`3D Verified Mastery Seal for ${certificateCode}`}
        className="h-40 w-40 rounded-3xl border border-emerald-500/30 bg-[#09090B]/80"
      />
      <p className="mt-2 font-mono text-xs font-semibold tracking-wider text-emerald-400">
        {certificateCode}
      </p>
    </div>
  );
}
