"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  getInitialPreloaderSeen,
  markPreloaderSeen,
  setPreloaderDocumentState,
  subscribePreloaderSession,
} from "./preloaderSession";

gsap.registerPlugin(useGSAP);

/**
 * 4-step cinematic timeline (~2.5s total on normal loads):
 * 1. "Em" mark springs in: scale 0.7 -> 1, blur 12px -> 0, back.out (0.00s - 0.56s)
 * 2. "empireae" wordmark reveals L->R in 8 quick steps rising from mask (0.36s - 0.94s)
 * 3. Flowing wave gradient (#FF6B2C -> #8B5CF6) tied to real loading progress (~0.80s - 1.60s),
 *    then crisp flash to solid white (1.60s - 1.85s)
 * 4. Expanding circular iris hole from logo centre revealing hero scaling 1.1 -> 1 (1.85s - 2.55s)
 */
const MIN_WAVE_FILL_MS = 780;
const WAVE_START_DELAY_MS = 780;
const MAX_WAIT_MS = 5500;
const REDUCED_MIN_MS = 350;

// Exact vertical ink bounds of /logo.png (500x500):
// "Em" mark: y = 157..301 (31.4%..60.2%)
// "empireae" wordmark: y = 304..355 (60.8%..71.0%)
// Wave waterline is at y = 6% of the SVG height -> translateY 68%..19%.
const WAVE_START_TRANSLATE_Y = 68;
const WAVE_END_TRANSLATE_Y = 19;

// Exact horizontal CSS clip-path inset percentages for each of the 8 letters in "empireae".
const WORDMARK_LETTERS: ReadonlyArray<{
  id: string;
  leftInset: number;
  rightInset: number;
}> = [
  { id: "e1", leftInset: 21.2, rightInset: 71.5 },
  { id: "m", leftInset: 28.5, rightInset: 62.1 },
  { id: "p", leftInset: 37.9, rightInset: 54.5 },
  { id: "i", leftInset: 45.5, rightInset: 51.9 },
  { id: "r", leftInset: 48.1, rightInset: 46.1 },
  { id: "e2", leftInset: 53.9, rightInset: 39.2 },
  { id: "a", leftInset: 60.8, rightInset: 32.2 },
  { id: "e3", leftInset: 67.8, rightInset: 24.8 },
];

export default function SuperPreloader() {
  const alreadySeenOnLoad = useSyncExternalStore(
    subscribePreloaderSession,
    getInitialPreloaderSeen,
    () => false
  );
  const [isDone, setIsDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const waveLiftRef = useRef<HTMLDivElement>(null);
  const waveLayerRef = useRef<HTMLDivElement>(null);
  const whiteFlashRef = useRef<HTMLDivElement>(null);
  const blobOneRef = useRef<HTMLDivElement>(null);
  const blobTwoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (alreadySeenOnLoad) {
        setPreloaderDocumentState("done");
        return;
      }

      const rootEl = rootRef.current;
      if (!rootEl) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      setPreloaderDocumentState("loading");

      const previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";

      const heroEl =
        document.querySelector<HTMLElement>(".yh-pin") ??
        document.querySelector<HTMLElement>("main");

      // Real loading milestones
      let domInteractive = document.readyState !== "loading";
      let windowLoaded = document.readyState === "complete";
      let fontsReady = !("fonts" in document);
      let logoDecoded = false;
      let isCancelled = false;
      let exitStarted = false;

      const onReadyStateChange = () => {
        if (document.readyState !== "loading") domInteractive = true;
        if (document.readyState === "complete") windowLoaded = true;
      };

      const onWindowLoad = () => {
        domInteractive = true;
        windowLoaded = true;
      };

      if (!windowLoaded) {
        document.addEventListener("readystatechange", onReadyStateChange);
        window.addEventListener("load", onWindowLoad, { once: true });
      }

      if (!fontsReady && "fonts" in document) {
        document.fonts.ready.then(
          () => {
            fontsReady = true;
          },
          () => {
            fontsReady = true;
          }
        );
      }

      const logoPreload = new window.Image();
      logoPreload.src = "/logo.png";
      if (logoPreload.complete) {
        logoDecoded = true;
      } else if (typeof logoPreload.decode === "function") {
        logoPreload.decode().then(
          () => {
            logoDecoded = true;
          },
          () => {
            logoDecoded = true;
          }
        );
      } else {
        logoPreload.onload = () => {
          logoDecoded = true;
        };
        logoPreload.onerror = () => {
          logoDecoded = true;
        };
      }

      const computeRealProgress = (elapsedMs: number): number => {
        if (elapsedMs >= MAX_WAIT_MS) return 1;
        const domImages = Array.from(document.images);
        const imageRatio =
          domImages.length === 0
            ? 1
            : domImages.filter((img) => img.complete).length / domImages.length;

        const score =
          (logoDecoded ? 0.15 : 0) +
          (domInteractive ? 0.2 : 0) +
          (fontsReady ? 0.2 : 0) +
          imageRatio * 0.15 +
          (windowLoaded ? 0.3 : 0);

        return Math.min(1, score);
      };

      const finishPreloader = () => {
        if (isCancelled) return;
        if (heroEl) {
          gsap.set(heroEl, { clearProps: "transform,transformOrigin,willChange" });
        }
        document.documentElement.style.overflow = previousOverflow;
        markPreloaderSeen();
        setPreloaderDocumentState("done");
        setIsDone(true);
      };

      // Reduced-motion fallback: calm solid logo -> brief real-load wait -> gentle opacity fade
      if (reducedMotion) {
        gsap.set([markRef.current, ".preloader-wordmark-letter"], {
          opacity: 0,
        });
        gsap.set(waveLayerRef.current, { opacity: 0 });
        gsap.set(whiteFlashRef.current, { opacity: 1, scale: 1 });

        const startMs = performance.now();
        const reducedTicker = () => {
          if (isCancelled || exitStarted) return;
          const elapsed = performance.now() - startMs;
          const ready =
            (windowLoaded && fontsReady && logoDecoded) ||
            elapsed >= MAX_WAIT_MS;
          if (ready && elapsed >= REDUCED_MIN_MS) {
            exitStarted = true;
            gsap.ticker.remove(reducedTicker);
            setPreloaderDocumentState("exiting");
            gsap.to(rootEl, {
              opacity: 0,
              duration: 0.28,
              ease: "power1.out",
              onComplete: finishPreloader,
            });
          }
        };

        gsap.ticker.add(reducedTicker);

        return () => {
          isCancelled = true;
          gsap.ticker.remove(reducedTicker);
          document.removeEventListener("readystatechange", onReadyStateChange);
          window.removeEventListener("load", onWindowLoad);
          document.documentElement.style.overflow = previousOverflow;
        };
      }

      // Ambient drifting gradient blobs behind the logo
      if (blobOneRef.current) {
        gsap.fromTo(
          blobOneRef.current,
          { xPercent: -72, yPercent: -68, scale: 1 },
          {
            xPercent: -56,
            yPercent: -54,
            scale: 1.12,
            duration: 5.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );
      }

      if (blobTwoRef.current) {
        gsap.fromTo(
          blobTwoRef.current,
          { xPercent: -28, yPercent: -32, scale: 1 },
          {
            xPercent: -44,
            yPercent: -46,
            scale: 1.1,
            duration: 6.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );
      }

      // Initial states for Steps 1-3
      gsap.set(markRef.current, {
        scale: 0.7,
        opacity: 0,
        filter: "blur(12px)",
        transformOrigin: "50% 46%",
      });

      gsap.set(".preloader-wordmark-letter", {
        y: 28,
        opacity: 0,
      });

      gsap.set(waveLayerRef.current, { opacity: 1 });
      gsap.set(whiteFlashRef.current, {
        opacity: 0,
        scale: 1,
        transformOrigin: "50% 51%",
      });

      // Step 1 & Step 2 intro timeline
      const introTl = gsap.timeline();

      // Step 1: "Em" mark springs in (scale 0.7 -> 1, blur 12px -> 0, back.out)
      introTl.to(markRef.current, {
        scale: 1,
        opacity: 0.28,
        filter: "blur(0px)",
        duration: 0.56,
        ease: "back.out(1.7)",
      });

      // Step 2: "empireae" wordmark reveals L -> R in 8 quick steps rising from mask
      introTl.to(
        ".preloader-wordmark-letter",
        {
          y: 0,
          opacity: 0.28,
          duration: 0.28,
          stagger: 0.045,
          ease: "power3.out",
        },
        0.36
      );

      // Step 3: Flowing wave gradient (#FF6B2C -> #8B5CF6) tied to real loading progress
      const applyWaveLevel = (progress: number) => {
        const liftEl = waveLiftRef.current;
        if (!liftEl) return;
        const clamped = Math.max(0, Math.min(1, progress));
        const translateY =
          WAVE_START_TRANSLATE_Y -
          clamped * (WAVE_START_TRANSLATE_Y - WAVE_END_TRANSLATE_Y);
        liftEl.style.transform = `translate3d(0, ${translateY.toFixed(3)}%, 0)`;
      };

      applyWaveLevel(0);

      const startTime = performance.now();
      let lastFrameTime = startTime;
      let visualProgress = 0;

      const runFlashAndIrisExit = () => {
        if (isCancelled || exitStarted) return;
        exitStarted = true;
        gsap.ticker.remove(progressTicker);

        // Pre-position the hero at scale 1.1 while still hidden behind the preloader
        if (heroEl) {
          gsap.set(heroEl, {
            scale: 1.1,
            transformOrigin: "50% 50%",
            willChange: "transform",
          });
        }

        const finaleTl = gsap.timeline({
          onComplete: finishPreloader,
        });

        // Step 3b: Flash to solid white
        finaleTl
          .to(whiteFlashRef.current, {
            opacity: 1,
            scale: 1.04,
            filter: "drop-shadow(0 0 28px rgba(255, 255, 255, 0.85))",
            duration: 0.14,
            ease: "power2.out",
          })
          .to(
            [markRef.current, ".preloader-wordmark-letter", waveLayerRef.current],
            {
              opacity: 0,
              duration: 0.1,
              ease: "power1.out",
            },
            "<0.04"
          )
          .to(whiteFlashRef.current, {
            scale: 1,
            filter: "drop-shadow(0 0 0px rgba(255, 255, 255, 0))",
            duration: 0.12,
            ease: "power2.inOut",
          });

        // Step 4: Circular hole expands from logo centre while hero scales 1.1 -> 1
        const iris = { r: 0 };
        finaleTl.addLabel("iris", "+=0.04");
        finaleTl.call(() => setPreloaderDocumentState("exiting"), undefined, "iris");

        finaleTl.to(
          iris,
          {
            r: 100,
            duration: 0.7,
            ease: "power3.inOut",
            onUpdate: () => {
              const r = iris.r;
              const inner = Math.max(0, r - 0.45);
              const mask = `radial-gradient(circle at 50% 50%, transparent ${inner.toFixed(2)}vmax, #000 ${r.toFixed(2)}vmax)`;
              rootEl.style.webkitMaskImage = mask;
              rootEl.style.maskImage = mask;
            },
          },
          "iris"
        );

        if (heroEl) {
          finaleTl.to(
            heroEl,
            {
              scale: 1,
              duration: 0.72,
              ease: "power3.out",
            },
            "iris"
          );
        }
      };

      const progressTicker = () => {
        if (isCancelled || exitStarted) return;

        const now = performance.now();
        const elapsed = now - startTime;
        const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
        lastFrameTime = now;

        // Wait until Step 1 & Step 2 are almost settled before rising the wave
        const waveElapsed = Math.max(0, elapsed - WAVE_START_DELAY_MS);
        const realProgress = computeRealProgress(elapsed);
        const waveTimeRatio = Math.min(waveElapsed / MIN_WAVE_FILL_MS, 1);
        const easedCeiling =
          waveTimeRatio < 0.5
            ? 2 * waveTimeRatio * waveTimeRatio
            : 1 - Math.pow(-2 * waveTimeRatio + 2, 2) / 2;

        const isReady =
          (windowLoaded && fontsReady && logoDecoded) || elapsed >= MAX_WAIT_MS;

        const targetProgress =
          waveElapsed <= 0
            ? 0
            : isReady
              ? easedCeiling
              : Math.min(realProgress * 0.92, easedCeiling * 0.92);

        const alpha = 1 - Math.exp(-11 * dt);
        visualProgress += (targetProgress - visualProgress) * alpha;

        if (isReady && waveTimeRatio >= 1 && visualProgress >= 0.992) {
          visualProgress = 1;
          applyWaveLevel(1);
          runFlashAndIrisExit();
          return;
        }

        applyWaveLevel(visualProgress);
      };

      gsap.ticker.add(progressTicker);

      return () => {
        isCancelled = true;
        gsap.ticker.remove(progressTicker);
        document.removeEventListener("readystatechange", onReadyStateChange);
        window.removeEventListener("load", onWindowLoad);
        if (heroEl) {
          gsap.set(heroEl, { clearProps: "transform,transformOrigin,willChange" });
        }
        document.documentElement.style.overflow = previousOverflow;
      };
    },
    { scope: rootRef, dependencies: [alreadySeenOnLoad] }
  );

  if (isDone || alreadySeenOnLoad) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Empire AE"
      className="preloader-root fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#02040d] select-none"
    >
      {/* Subtle binary matrix texture matching brand theme */}
      <div
        aria-hidden="true"
        className="theme-binary-bg pointer-events-none absolute inset-0 opacity-75"
      />

      {/* 2 soft blurred cobalt & ice-blue gradient blobs drifting slowly behind the logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={blobOneRef}
          className="preloader-blob preloader-blob-cobalt absolute top-1/2 left-1/2 rounded-full"
        />
        <div
          ref={blobTwoRef}
          className="preloader-blob preloader-blob-ice absolute top-1/2 left-1/2 rounded-full"
        />
      </div>

      {/* Centered responsive logo stage (desktop + 375px mobile) */}
      <div className="preloader-logo-stage relative z-10 h-[min(280px,78vw)] w-[min(280px,78vw)] sm:h-[320px] sm:w-[320px]">
        {/* Step 1: "Em" mark clipped from /logo.png (y: 0%..60.5%) */}
        <div
          ref={markRef}
          className="preloader-mark-clip pointer-events-none absolute inset-0 will-change-transform"
        >
          <Image
            src="/logo.png"
            alt="Empire AE"
            fill
            sizes="(max-width: 640px) 280px, 320px"
            priority
            unoptimized
            className="object-contain"
          />
        </div>

        {/* Step 2: "empireae" wordmark masked & revealed L->R in 8 quick steps */}
        <div
          aria-hidden="true"
          className="preloader-wordmark-mask pointer-events-none absolute inset-0"
        >
          {WORDMARK_LETTERS.map((letter) => (
            <div
              key={letter.id}
              className="preloader-wordmark-letter absolute inset-0 will-change-transform"
              style={{
                clipPath: `inset(60.5% ${letter.rightInset}% 28.2% ${letter.leftInset}%)`,
              }}
            >
              <Image
                src="/logo.png"
                alt=""
                fill
                sizes="(max-width: 640px) 280px, 320px"
                priority
                unoptimized
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {/* Step 3a: Flowing wave gradient (#FF6B2C -> #8B5CF6) masked to /logo.png */}
        <div
          ref={waveLayerRef}
          aria-hidden="true"
          className="preloader-logo-mask pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            ref={waveLiftRef}
            className="preloader-wave-lift absolute inset-0 h-full w-full will-change-transform"
          >
            {/* Secondary counter-drifting wave for liquid depth */}
            <svg
              viewBox="0 0 200 100"
              preserveAspectRatio="none"
              className="preloader-wave preloader-wave-back absolute top-0 left-0 h-[115%] w-[200%]"
            >
              <defs>
                <linearGradient
                  id="preloader-grad-back"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#274bdb" stopOpacity="0.65" />
                  <stop offset="25%" stopColor="#8cc8ff" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#274bdb" stopOpacity="0.65" />
                  <stop offset="75%" stopColor="#8cc8ff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#274bdb" stopOpacity="0.65" />
                </linearGradient>
              </defs>
              <path
                d="M 0 7 Q 25 11.5, 50 7 T 100 7 T 150 7 T 200 7 L 200 100 L 0 100 Z"
                fill="url(#preloader-grad-back)"
              />
            </svg>

            {/* Primary flowing gradient wave (cobalt -> ice-blue, seamless across 200% width) */}
            <svg
              viewBox="0 0 200 100"
              preserveAspectRatio="none"
              className="preloader-wave preloader-wave-front absolute top-0 left-0 h-[115%] w-[200%]"
            >
              <defs>
                <linearGradient
                  id="preloader-grad-front"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#274bdb" />
                  <stop offset="25%" stopColor="#8cc8ff" />
                  <stop offset="50%" stopColor="#274bdb" />
                  <stop offset="75%" stopColor="#8cc8ff" />
                  <stop offset="100%" stopColor="#274bdb" />
                </linearGradient>
              </defs>
              <path
                d="M 0 6 Q 25 1.2, 50 6 T 100 6 T 150 6 T 200 6 L 200 100 L 0 100 Z"
                fill="url(#preloader-grad-front)"
              />
            </svg>
          </div>
        </div>

        {/* Step 3b: Crisp solid-white flash layer masked to /logo.png */}
        <div
          ref={whiteFlashRef}
          aria-hidden="true"
          className="preloader-white-flash pointer-events-none absolute inset-0 will-change-transform"
        >
          <Image
            src="/logo.png"
            alt=""
            fill
            sizes="(max-width: 640px) 280px, 320px"
            priority
            unoptimized
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
