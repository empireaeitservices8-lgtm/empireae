"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const MIN_DISPLAY_MS = 1600;
const EXIT_DURATION_MS = 700;

export default function SuperPreloader() {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDuration = prefersReducedMotion ? 400 : MIN_DISPLAY_MS;
    const exitDuration = prefersReducedMotion ? 200 : EXIT_DURATION_MS;

    const startTime = performance.now();
    let pageLoaded = document.readyState === "complete";

    const onLoad = () => {
      pageLoaded = true;
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(elapsed / minDuration, 1);
      const eased = 1 - Math.pow(1 - timeRatio, 3);
      const targetProgress = pageLoaded
        ? Math.round(eased * 100)
        : Math.min(Math.round(eased * 90), 90);

      setProgress(targetProgress);

      if (timeRatio >= 1 && pageLoaded) {
        setProgress(100);
        exitTimer = setTimeout(() => {
          setIsExiting(true);
          unmountTimer = setTimeout(() => {
            setIsMounted(false);
          }, exitDuration);
        }, 120);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
      if (exitTimer) clearTimeout(exitTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading application"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white select-none transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "pointer-events-none opacity-0 scale-[1.04]"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Animated PNG logo directly on black background */}
      <div className="preloader-logo-stage relative flex items-center justify-center">
        {/* Soft ambient glow behind the PNG */}
        <div
          aria-hidden="true"
          className="preloader-pulse pointer-events-none absolute h-40 w-40 rounded-full bg-white/15 blur-3xl"
        />

        {/* PNG image with entrance, breathing scale, and light-sweep animation */}
        <div className="preloader-logo-wrap relative h-44 w-44 overflow-hidden sm:h-52 sm:w-52">
          <Image
            src="/logo.png"
            alt="Empire"
            fill
            sizes="(max-width: 640px) 176px, 208px"
            priority
            className="preloader-logo-img object-contain mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="preloader-sheen pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg] mix-blend-overlay"
          />
        </div>
      </div>

      {/* Minimal progress bar */}
      <div className="relative mt-6 flex flex-col items-center gap-2.5">
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/55 tabular-nums uppercase">
          {progress}%
        </span>
      </div>
    </div>
  );
}
