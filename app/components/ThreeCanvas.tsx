"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Cobalt & ice-blue studio lighting
    const ambientLight = new THREE.AmbientLight(0x8cc8ff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x9dd0ff, 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x274bdb, 4.5, 25);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    // Central 3D Cobalt Glass & Wireframe Sculpture
    const rig = new THREE.Group();
    scene.add(rig);

    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a3ab8,
      emissive: 0x0a174d,
      roughness: 0.14,
      metalness: 0.25,
      transmission: 0.55,
      transparent: true,
      opacity: 0.42,
      ior: 1.45,
      reflectivity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8cc8ff,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rig.add(wireMesh);

    const ringOneGeo = new THREE.TorusGeometry(2.35, 0.012, 16, 120);
    const ringOneMat = new THREE.MeshBasicMaterial({
      color: 0x5b86ff,
      transparent: true,
      opacity: 0.35,
    });
    const ringOne = new THREE.Mesh(ringOneGeo, ringOneMat);
    ringOne.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    rig.add(ringOne);

    const ringTwoGeo = new THREE.TorusGeometry(2.85, 0.008, 16, 120);
    const ringTwoMat = new THREE.MeshBasicMaterial({
      color: 0x8cc8ff,
      transparent: true,
      opacity: 0.2,
    });
    const ringTwo = new THREE.Mesh(ringTwoGeo, ringTwoMat);
    ringTwo.rotation.set(-Math.PI / 4, Math.PI / 5, 0);
    rig.add(ringTwo);

    // 3D Particle Field
    const particleCount = 750;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorPalette = [
      new THREE.Color(0x274bdb),
      new THREE.Color(0x8cc8ff),
      new THREE.Color(0xeef6ff),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 24;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 16 - 2;

      const c = colorPalette[i % colorPalette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Scroll & pointer targets
    let scrollProgress = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    if (reducedMotion) {
      rig.position.set(1.4, 0, -0.5);
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        coreGeo.dispose();
        coreMat.dispose();
        wireGeo.dispose();
        wireMat.dispose();
        ringOneGeo.dispose();
        ringOneMat.dispose();
        ringTwoGeo.dispose();
        ringTwoMat.dispose();
        particlesGeo.dispose();
        particlesMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      currentMouseX += (targetMouseX - currentMouseX) * 0.04;
      currentMouseY += (targetMouseY - currentMouseY) * 0.04;

      // Scroll-driven choreography: glide sculpture smoothly across the viewport
      const targetRigX = Math.sin(scrollProgress * Math.PI * 1.6) * 2.2;
      const targetRigY = (0.5 - scrollProgress) * 1.1;
      const targetRigScale = 0.85 + Math.sin(scrollProgress * Math.PI) * 0.35;

      rig.position.x += (targetRigX - rig.position.x) * 0.05;
      rig.position.y += (targetRigY - rig.position.y) * 0.05;
      rig.scale.setScalar(rig.scale.x + (targetRigScale - rig.scale.x) * 0.05);

      rig.rotation.y =
        elapsed * 0.16 + scrollProgress * Math.PI * 2.2 + currentMouseX * 0.25;
      rig.rotation.x =
        elapsed * 0.09 + scrollProgress * Math.PI * 0.8 - currentMouseY * 0.2;

      ringOne.rotation.z = elapsed * 0.14;
      ringTwo.rotation.z = -elapsed * 0.1;

      particles.rotation.y = elapsed * 0.02 + scrollProgress * 0.6;
      particles.position.y = scrollProgress * 2.4;

      camera.position.z = 7.5 - Math.sin(scrollProgress * Math.PI) * 1.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringOneGeo.dispose();
      ringOneMat.dispose();
      ringTwoGeo.dispose();
      ringTwoMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
