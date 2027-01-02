"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { ParallaxBarrierEffect } from "three/examples/jsm/effects/ParallaxBarrierEffect.js";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  src: string;
}

interface TeamParallaxSceneProps {
  members: TeamMember[];
}

interface BubbleNode {
  group: THREE.Group;
  shell: THREE.Mesh;
  photoDisc: THREE.Mesh;
  member: TeamMember;
  basePos: THREE.Vector3;
  phaseOffset: number;
  speed: number;
  radius: number;
  hoverAmount: number;
}

function createBubbleShellMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewDir);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

        // Crisp Fresnel rim: keep center 100% clear so portraits stay razor-sharp
        float fresnel = pow(1.0 - ndotv, 3.6);

        // Subtle iridescent glass-bubble rim
        float shift = ndotv * 4.0 + uTime * 0.6 + N.x * 1.2 + N.y * 1.0;
        vec3 irid = 0.5 + 0.5 * cos(shift + vec3(0.0, 2.094, 4.188));
        vec3 rimColor = mix(vec3(0.75, 0.92, 1.0), irid, 0.4);

        // Glossy specular highlights concentrated near the bubble rim
        vec3 L1 = normalize(vec3(0.6, 0.8, 0.75));
        vec3 H1 = normalize(L1 + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 96.0) * smoothstep(0.15, 0.75, 1.0 - ndotv);

        vec3 L2 = normalize(vec3(-0.7, -0.5, 0.55));
        vec3 H2 = normalize(L2 + V);
        float spec2 = pow(max(dot(N, H2), 0.0), 48.0) * 0.35 * smoothstep(0.2, 0.8, 1.0 - ndotv);

        vec3 color = rimColor * (0.2 + fresnel * 1.45) + vec3(1.0) * (spec1 * 1.2 + spec2);
        float alpha = clamp(fresnel * 0.88 + spec1 * 0.9 + spec2 * 0.35, 0.0, 0.96);

        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

function createPlaceholderTexture(initials: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.35,
      size * 0.3,
      16,
      size * 0.5,
      size * 0.5,
      size * 0.65
    );
    grad.addColorStop(0, "#334155");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "600 72px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials, size / 2, size / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function removeTemplateBackground(
  ctx: CanvasRenderingContext2D,
  size: number
): void {
  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;
  const total = size * size;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isTealOrGreenBg = (idx: number): boolean => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    // Matches the Empire teal/mint-green backdrop & its lighter watermark/rings
    return g > r + 14 && b >= r - 6 && g - r + (b - r) > 22;
  };

  const isWhiteBg = (idx: number): boolean => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return r > 236 && g > 236 && b > 236 && maxC - minC < 18;
  };

  const isBgCandidate = (idx: number): boolean =>
    isTealOrGreenBg(idx) || isWhiteBg(idx);

  const enqueue = (idx: number) => {
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isBgCandidate(idx)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed flood-fill from top, left, and right edges (avoids bottom-center white shirts)
  for (let x = 0; x < size; x++) {
    enqueue(x);
  }
  for (let y = 0; y < size; y++) {
    enqueue(y * size);
    enqueue(y * size + (size - 1));
  }

  while (head < tail) {
    const curr = queue[head++];
    const x = curr % size;
    const y = (curr - x) / size;

    if (x > 0) enqueue(curr - 1);
    if (x < size - 1) enqueue(curr + 1);
    if (y > 0) enqueue(curr - size);
    if (y < size - 1) enqueue(curr + size);
  }

  // Clear background pixels and soften/despill 1px fringe around hair & shoulders
  for (let i = 0; i < total; i++) {
    const o = i * 4;
    if (isBg[i]) {
      data[o + 3] = 0;
      continue;
    }

    const x = i % size;
    const y = (i - x) / size;
    let bgNeighbors = 0;
    if (x > 0 && isBg[i - 1]) bgNeighbors++;
    if (x < size - 1 && isBg[i + 1]) bgNeighbors++;
    if (y > 0 && isBg[i - size]) bgNeighbors++;
    if (y < size - 1 && isBg[i + size]) bgNeighbors++;

    if (bgNeighbors > 0) {
      data[o + 3] = Math.round(255 * (1 - bgNeighbors * 0.2));
      // Despill green/teal fringe
      const r = data[o];
      const g = data[o + 1];
      const b = data[o + 2];
      if (g > r + 8 && g > b) {
        data[o + 1] = Math.round((r + b) * 0.5);
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

function createCroppedPhotoTexture(
  img: HTMLImageElement,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(size / iw, size / ih);
    const sw = size / scale;
    const sh = size / scale;
    const sx = (iw - sw) / 2;
    // Bias slightly upward so faces near the top of portraits stay centered
    const sy = Math.max(0, (ih - sh) * 0.25);

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
    removeTemplateBackground(ctx, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(16, maxAnisotropy);
  texture.minFilter = THREE.LinearMipmapNearestFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

export default function TeamParallaxScene({ members }: TeamParallaxSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const isPaused = userPaused ?? prefersReducedMotion;
  const [barrierEnabled, setBarrierEnabled] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showRoster, setShowRoster] = useState(false);

  const isPausedRef = useRef(isPaused);
  const barrierEnabledRef = useRef(barrierEnabled);
  const isSkippedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    barrierEnabledRef.current = barrierEnabled;
  }, [barrierEnabled]);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
    );
  }, [members, searchQuery]);

  const selectedMember =
    selectedIndex !== null && members[selectedIndex]
      ? members[selectedIndex]
      : null;

  const stepSelected = useCallback(
    (delta: number) => {
      if (members.length === 0) return;
      setSelectedIndex((prev) => {
        if (prev === null) return 0;
        return (prev + delta + members.length) % members.length;
      });
    },
    [members.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") stepSelected(1);
      if (e.key === "ArrowLeft") stepSelected(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, stepSelected]);

  useEffect(() => {
    const host = canvasHostRef.current;
    const stage = stageRef.current;
    if (!host || !stage) return;

    let disposed = false;
    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070e);

    // Match official Three.js webgl_effects_parallaxbarrier world scale
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.01, 100);
    camera.position.set(0, 0, 4.4);
    camera.focus = 4.4;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.minDistance = 1.2;
    controls.maxDistance = 14;
    controls.rotateSpeed = 0.75;
    controls.zoomSpeed = 0.9;

    const effect = new ParallaxBarrierEffect(renderer);
    effect.setSize(width, height);

    // Subtle background star/dust particles for 3D depth
    const starCount = 500;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.035,
      transparent: true,
      opacity: 0.5,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Shared geometries (high segment count for crisp silhouettes)
    const sphereGeo = new THREE.SphereGeometry(1, 64, 48);
    const discGeo = new THREE.CircleGeometry(0.92, 64);

    const bubbleShellMaterial = createBubbleShellMaterial();

    const bubbles: BubbleNode[] = [];
    const disposableTextures: THREE.Texture[] = [];
    const disposableMaterials: THREE.Material[] = [
      bubbleShellMaterial,
      starMat,
    ];
    const hitTargets: THREE.Object3D[] = [];

    // Distribute bubbles in a 3D cloud matching Three.js parallaxbarrier scale
    const total = Math.max(members.length, 1);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    members.forEach((member, idx) => {
      const group = new THREE.Group();

      const t = (idx + 0.5) / total;
      const angle = idx * goldenAngle;
      const spreadX = Math.cos(angle) * (0.9 + Math.sqrt(t) * 3.8);
      const spreadY = ((idx % 7) - 3) * 0.65 + Math.sin(angle * 1.7) * 1.1;
      const spreadZ = (Math.sin(idx * 1.37) * 0.5 + (t - 0.5)) * 5.0;

      const radius = 0.24 + ((idx * 17) % 12) * 0.015;
      group.position.set(spreadX, spreadY, spreadZ);
      group.scale.setScalar(radius);

      const initials = member.name.slice(0, 2).toUpperCase();
      const placeholderTex = createPlaceholderTexture(initials);
      disposableTextures.push(placeholderTex);

      const discMat = new THREE.MeshBasicMaterial({
        map: placeholderTex,
        transparent: true,
        alphaTest: 0.08,
        side: THREE.FrontSide,
        toneMapped: false,
      });
      disposableMaterials.push(discMat);

      const photoDisc = new THREE.Mesh(discGeo, discMat);
      photoDisc.userData.memberIndex = idx;
      photoDisc.renderOrder = 1;

      const shell = new THREE.Mesh(sphereGeo, bubbleShellMaterial);
      shell.userData.memberIndex = idx;
      shell.renderOrder = 2;

      group.add(photoDisc);
      group.add(shell);
      scene.add(group);

      hitTargets.push(shell);

      bubbles.push({
        group,
        shell,
        photoDisc,
        member,
        basePos: new THREE.Vector3(spreadX, spreadY, spreadZ),
        phaseOffset: idx,
        speed: 1,
        radius,
        hoverAmount: 0,
      });
    });

    // Progressive image loading with concurrency cap to keep UI responsive
    let nextToLoad = 0;
    const maxConcurrent = 6;
    let activeLoads = 0;

    const loadNext = () => {
      if (disposed) return;
      while (activeLoads < maxConcurrent && nextToLoad < bubbles.length) {
        const node = bubbles[nextToLoad++];
        activeLoads++;
        const img = new window.Image();
        img.decoding = "async";
        img.onload = () => {
          activeLoads--;
          if (disposed) return;
          const tex = createCroppedPhotoTexture(img, maxAnisotropy);
          disposableTextures.push(tex);
          const mat = node.photoDisc.material as THREE.MeshBasicMaterial;
          mat.map = tex;
          mat.needsUpdate = true;
          setLoadedCount((c) => c + 1);
          loadNext();
        };
        img.onerror = () => {
          activeLoads--;
          if (disposed) return;
          setLoadedCount((c) => c + 1);
          loadNext();
        };
        img.src = node.member.src;
      }
    };
    loadNext();

    // Raycasting & distinguishing drag (3D orbit) from click (open member)
    let pointerNdcX = 0;
    let pointerNdcY = 0;
    let pointerActive = false;
    let pointerDownPos = { x: 0, y: 0 };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredIdx: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      pointerNdcX = nx * 2 - 1;
      pointerNdcY = -(ny * 2 - 1);
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      hoveredIdx = null;
      setHoveredMember(null);
      renderer.domElement.style.cursor = "grab";
    };

    const onClick = (e: MouseEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return;
      if (hoveredIdx !== null) {
        setSelectedIndex(hoveredIdx);
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      effect.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Pause background WebGL rendering when hidden or skipped via content-visibility
    const onContentVisibility = (event: Event) => {
      const cvEvent = event as Event & { skipped?: boolean };
      isSkippedRef.current = Boolean(cvEvent.skipped);
    };
    stage.addEventListener("contentvisibilityautostatechange", onContentVisibility);

    let fallbackObserver: IntersectionObserver | null = null;
    if (!("contentVisibility" in document.documentElement.style)) {
      fallbackObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isSkippedRef.current = !entry.isIntersecting;
          });
        },
        { rootMargin: "200px" }
      );
      fallbackObserver.observe(stage);
    }

    let rafId = 0;
    let simTime = 0;
    let lastTimestamp = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(now - lastTimestamp, 64);
      lastTimestamp = now;

      if (document.hidden || isSkippedRef.current) {
        return;
      }

      if (!isPausedRef.current) {
        simTime += dt;
      }

      const timer = simTime * 0.00022;
      bubbleShellMaterial.uniforms.uTime.value = timer * 3.0;

      controls.update();
      camera.focus = camera.position.distanceTo(controls.target);

      stars.rotation.y = timer * 0.15;

      // Raycast for bubble hover
      if (pointerActive) {
        pointer.set(pointerNdcX, pointerNdcY);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        const nextHover =
          hits.length > 0 && typeof hits[0].object.userData.memberIndex === "number"
            ? (hits[0].object.userData.memberIndex as number)
            : null;

        if (nextHover !== hoveredIdx) {
          hoveredIdx = nextHover;
          setHoveredMember(hoveredIdx !== null ? members[hoveredIdx] : null);
          renderer.domElement.style.cursor =
            hoveredIdx !== null ? "pointer" : "grab";
        }
      }

      // Three.js webgl_effects_parallaxbarrier continuous 3D orbital motion
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.group.position.x = b.basePos.x * 0.45 + 2.6 * Math.cos(timer + i);
        b.group.position.y = b.basePos.y * 0.45 + 2.2 * Math.sin(timer + i * 1.1);
        b.group.position.z = b.basePos.z * 0.6 + 1.4 * Math.sin(timer * 0.8 + i * 0.9);

        // Keep member portrait facing the camera inside the bubble
        b.photoDisc.quaternion.copy(camera.quaternion);

        const targetHover = hoveredIdx === i ? 1 : 0;
        b.hoverAmount += (targetHover - b.hoverAmount) * 0.14;
        const scale = b.radius * (1 + b.hoverAmount * 0.32);
        b.group.scale.setScalar(scale);
      }

      if (barrierEnabledRef.current) {
        effect.render(scene, camera);
      } else {
        renderer.render(scene, camera);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      stage.removeEventListener(
        "contentvisibilityautostatechange",
        onContentVisibility
      );
      fallbackObserver?.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("click", onClick);
      controls.dispose();

      sphereGeo.dispose();
      discGeo.dispose();
      starGeo.dispose();
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      effect.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [members]);

  return (
    <main
      ref={stageRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#04060c] text-white select-none"
    >
      {/* Fullscreen Three.js ParallaxBarrier Canvas */}
      <div
        ref={canvasHostRef}
        className="fixed inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Top HUD */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-2 text-xs font-medium tracking-wide text-white/85 backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/10"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Empire</span>
          </Link>
          <div className="rounded-full border border-white/10 bg-black/50 px-4 py-2 backdrop-blur-md">
            <h1 className="text-xs font-semibold tracking-[0.22em] text-white uppercase">
              Our Team{" "}
              <span className="ml-1.5 font-mono text-sky-300/90">
                {members.length}
              </span>
            </h1>
          </div>
        </div>

        {/* Accessible Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBarrierEnabled((v) => !v)}
            className="rounded-full border border-white/15 bg-black/55 px-3.5 py-2 font-mono text-[11px] tracking-wider text-white/90 uppercase backdrop-blur-md transition-colors hover:border-sky-400/50 hover:bg-sky-500/15"
          >
            Parallax Barrier: {barrierEnabled ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => setUserPaused(!isPaused)}
            className="rounded-full border border-white/15 bg-black/55 px-3.5 py-2 font-mono text-[11px] tracking-wider text-white/90 uppercase backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/10"
          >
            {isPaused ? "Play" : "Pause"}
          </button>

          <button
            type="button"
            onClick={() => setShowRoster((s) => !s)}
            aria-expanded={showRoster}
            className="rounded-full border border-white/15 bg-black/55 px-3.5 py-2 font-mono text-[11px] tracking-wider text-white/90 uppercase backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/10"
          >
            {showRoster ? "Hide Roster" : "Roster"}
          </button>
        </div>
      </header>

      {/* Hover Tooltip */}
      {hoveredMember && !selectedMember && (
        <div className="pointer-events-none fixed bottom-20 left-1/2 z-20 -translate-x-1/2 rounded-2xl border border-sky-300/30 bg-black/80 px-5 py-2.5 text-center backdrop-blur-md">
          <p className="text-sm font-semibold tracking-wide text-white">
            {hoveredMember.name}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#76ABAE]">
            {hoveredMember.role}
          </p>
        </div>
      )}

      {/* Bottom Status Bar */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-center justify-between px-4 py-4 sm:px-6">
        <p className="rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/65 uppercase backdrop-blur-md">
          Drag to orbit 3D &middot; Scroll to zoom &middot; Click any bubble
        </p>

        {loadedCount < members.length && (
          <p className="rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-sky-300/85 tabular-nums uppercase backdrop-blur-md">
            Loading {loadedCount}/{members.length}
          </p>
        )}
      </footer>

      {/* Keyboard / Screen-Reader Friendly Roster Drawer */}
      {showRoster && (
        <aside
          aria-label="Team member roster"
          className="fixed inset-y-0 right-0 z-30 flex w-full max-w-sm flex-col border-l border-white/15 bg-black/85 p-5 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-2 pb-4">
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase">
              Team Roster ({filteredMembers.length})
            </h2>
            <button
              type="button"
              onClick={() => setShowRoster(false)}
              className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80 hover:bg-white/10"
            >
              Close
            </button>
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, role, or department..."
            aria-label="Search team member"
            className="mb-4 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-sky-400 focus:outline-none"
          />

          <ul className="grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto pr-1">
            {filteredMembers.map((member) => {
              const originalIdx = members.findIndex((m) => m.id === member.id);
              return (
                <li key={member.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(originalIdx);
                      setShowRoster(false);
                    }}
                    className="group flex w-full flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 text-center transition-colors hover:border-sky-400/45 hover:bg-white/10"
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-full border border-white/20">
                      <Image
                        src={member.src}
                        alt={member.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <span className="line-clamp-1 text-xs font-medium text-white/90">
                      {member.name}
                    </span>
                    <span className="line-clamp-1 text-[10px] text-[#76ABAE]">
                      {member.role}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      )}

      {/* Selected Member Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMember.name}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-white/20 bg-[#080c18]/95 p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close member details"
              className="absolute top-4 right-4 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80 hover:bg-white/15"
            >
              Esc
            </button>

            <div className="relative mt-2 h-52 w-52 overflow-hidden rounded-full border-2 border-[#76ABAE]/60 shadow-[0_0_40px_rgba(118,171,174,0.28)]">
              <Image
                src={selectedMember.src}
                alt={selectedMember.name}
                fill
                sizes="208px"
                className="object-cover object-top"
              />
            </div>

            <span className="mt-4 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-wider text-white/80 uppercase">
              {selectedMember.department}
            </span>
            <h2 className="mt-3 text-xl font-semibold tracking-wide text-white">
              {selectedMember.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#76ABAE]">
              {selectedMember.role}
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
              {(selectedIndex ?? 0) + 1} / {members.length}
            </p>

            <div className="mt-6 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => stepSelected(-1)}
                className="flex-1 rounded-full border border-white/15 bg-white/5 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
              >
                &larr; Prev
              </button>
              <button
                type="button"
                onClick={() => stepSelected(1)}
                className="flex-1 rounded-full border border-white/15 bg-white/5 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/15"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
