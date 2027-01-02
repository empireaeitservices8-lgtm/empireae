"use client";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const START = 2017;
const END = 2027;
const FONTS = ["Abril Fatface", "Anton", "Syne", "Bungee", "Monoton"];
const WIDE = ["Bungee", "Monoton", "Syne"];
const clamp = (v) => Math.max(0, Math.min(1, v));

// Autoplay timing
const AUTOPLAY_DELAY_MS = 700; // hold on 2017 while the preloader's iris opens
const AUTOPLAY_DURATION_MS = 8200; // full 0 -> 1 run (years count over the first 60%)

const css = `
@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=Bungee&family=DM+Sans:wght@400;600&family=Monoton&family=Syne:wght@800&display=swap');
.yh{height:100vh;height:100svh;background:radial-gradient(ellipse 85% 75% at 85% 18%,rgba(28,60,184,.48) 0%,transparent 52%),radial-gradient(ellipse 70% 65% at 15% 88%,rgba(19,42,138,.42) 0%,transparent 55%),#02040d;color:#eef4ff;font:17px/1.6 "DM Sans",sans-serif}
.yh *{box-sizing:border-box;margin:0}
.yh-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;text-align:center}
.yh-c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px}

/* Subtle architectural grid & radial cobalt aura */
.yh-grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(to right,rgba(140,200,255,.045) 1px,transparent 1px),linear-gradient(to bottom,rgba(140,200,255,.045) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 22%,transparent 76%);mask-image:radial-gradient(circle at 50% 50%,#000 22%,transparent 76%)}
.yh-aura{position:absolute;width:min(620px,90vw);height:min(360px,52vh);border-radius:50%;pointer-events:none;background:radial-gradient(ellipse at center,rgba(39,75,219,.38) 0%,rgba(140,200,255,.14) 45%,transparent 74%);filter:blur(44px);transition:opacity .6s ease}

/* Deep cobalt-obsidian transition */
.yh-navy,.yh-end{background:radial-gradient(ellipse 80% 70% at 82% 16%,rgba(34,74,216,.55) 0%,transparent 52%),radial-gradient(ellipse 75% 65% at 18% 88%,rgba(22,49,158,.46) 0%,transparent 55%),#02040d}
.yh-end{color:#eef4ff}

/* Brand eyebrow pill */
.yh-brand{position:relative;display:inline-flex;align-items:center;gap:10px;padding:6px 16px;border-radius:999px;font-weight:600;font-size:13px;letter-spacing:.22em;text-transform:uppercase;border:1px solid rgba(140,200,255,.24);background:rgba(12,24,78,.36);backdrop-filter:blur(10px);color:#dbeeff}
.yh-dot{width:6px;height:6px;border-radius:50%;background:#8cc8ff;box-shadow:0 0 12px #8cc8ff}

/* Year stage: clean, unobstructed, 3D time-tunnel perspective */
.yh-year-stage{position:relative;display:flex;align-items:center;justify-content:center;min-height:clamp(120px,26vw,350px);padding:0.08em 0.1em;perspective:1100px;transform-style:preserve-3d}
.yh-horizon{position:absolute;left:50%;width:min(680px,84vw);height:1px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,rgba(140,200,255,.28),transparent);pointer-events:none}
.yh-horizon-top{top:0}
.yh-horizon-bot{bottom:0}

/* Depth-warp echo behind the year (radiates outward in Z-space on tick) */
.yh-year-echo{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 clamp(90px,24vw,330px)/1.1 "Abril Fatface",serif;white-space:nowrap;color:#8cc8ff;opacity:0;pointer-events:none;will-change:transform,opacity,filter;user-select:none}

.yh-year{position:relative;z-index:1;display:inline-flex;align-items:baseline;justify-content:center;gap:.02em;font:400 clamp(90px,24vw,330px)/1.1 "Abril Fatface",serif;white-space:nowrap;color:#eef6ff;text-shadow:0 12px 48px rgba(39,75,219,.45);transform-style:preserve-3d}
.yh-digit-slot{display:inline-flex;align-items:center;justify-content:center;overflow:hidden;padding:0.05em 0.025em}
.yh-digit-char{display:inline-block;will-change:transform,opacity,filter;transform-origin:50% 55%}

@media(prefers-reduced-motion:no-preference){
.yh-note-in{animation:yh-note-fade .38s cubic-bezier(.16,1,.3,1) both}
}
@keyframes yh-note-fade{
  0%{opacity:0;transform:translateY(8px)}
  100%{opacity:.85;transform:translateY(0)}
}

.yh-note{position:relative;font-size:16px;letter-spacing:.04em;color:#b8d7ff;opacity:.85}

/* Finale stage showcasing the uploaded brand & glass visuals */
.yh-end-glow{position:absolute;width:min(540px,88vw);height:min(540px,88vw);border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(58,102,245,.38) 0%,rgba(39,75,219,.16) 45%,transparent 72%);filter:blur(52px)}
.yh-end-grid{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:18px;max-width:960px;width:100%}
.yh-end-showcase{display:flex;align-items:center;justify-content:center;gap:clamp(14px,2.5vw,28px);width:100%}
.yh-end-main{position:relative;width:min(380px,70vw,42svh);aspect-ratio:4/5;border-radius:24px;overflow:hidden;border:1px solid rgba(140,200,255,.28);box-shadow:0 28px 80px rgba(3,8,34,.85),0 0 42px rgba(39,75,219,.32);animation:yh-float 5s ease-in-out infinite alternate}
.yh-end-side{position:relative;width:min(200px,24vw);aspect-ratio:4/5;border-radius:18px;overflow:hidden;border:1px solid rgba(140,200,255,.18);box-shadow:0 18px 48px rgba(3,8,34,.75);opacity:.92}
@media(max-width:700px){.yh-end-side{display:none}}
.yh-end-main img,.yh-end-side img{width:100%;height:100%;object-fit:cover;display:block}
@keyframes yh-float{to{transform:translateY(-12px) rotate(1.2deg)}}
.yh-end h1{position:relative;font:800 clamp(32px,5.6vw,64px)/1.08 Syne,sans-serif;letter-spacing:-.02em;background:linear-gradient(120deg,#ffffff 20%,#8cc8ff 65%,#3b6bf5 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.yh-end p{position:relative;font-size:clamp(15px,2vw,18px);letter-spacing:.06em;color:rgba(219,238,255,.82)}
@media(prefers-reduced-motion:reduce){.yh-end-main{animation:none}}
`;

export default function YearHero() {
  const run = useRef(null);
  const pin = useRef(null);
  const digitRefs = useRef([]);
  const echoRef = useRef(null);
  const horizonTopRef = useRef(null);
  const horizonBotRef = useRef(null);
  const prevYearRef = useRef(START);
  const [p, setP] = useState(0);

  // Autoplay: start once the preloader begins its exit (or immediately if it isn't showing)
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let timer;
    let started = false;

    const play = () => {
      if (started) return;
      started = true;
      observer.disconnect();
      timer = setTimeout(() => {
        const t0 = performance.now();
        const tick = (now) => {
          const v = clamp((now - t0) / AUTOPLAY_DURATION_MS);
          setP(v);
          if (v < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }, AUTOPLAY_DELAY_MS);
    };

    const check = () => {
      const state = root.dataset.preloader;
      if (
        state === "exiting" ||
        state === "done" ||
        (!state && !document.querySelector(".preloader-root"))
      ) {
        play();
      }
    };

    const observer = new MutationObserver(check);
    observer.observe(root, { attributes: true, attributeFilter: ["data-preloader"] });
    check();

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  const countProgress = clamp(p / 0.6);
  const year = START + Math.round(countProgress * (END - START));
  const digits = String(year).split("");

  // GSAP 3D time-tunnel warp & per-digit kinetic odometer on year change
  useEffect(() => {
    const prevStr = String(prevYearRef.current);
    const curStr = String(year);
    prevYearRef.current = year;

    if (prevStr === curStr) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // 1. Depth-warp echo radiating out in Z-space behind the year
    if (echoRef.current) {
      gsap.killTweensOf(echoRef.current);
      gsap.fromTo(
        echoRef.current,
        { scale: 0.94, opacity: 0.34, filter: "blur(4px)" },
        { scale: 1.24, opacity: 0, filter: "blur(22px)", duration: 0.56, ease: "expo.out" }
      );
    }

    // 2. Subtle horizon-line pulse framing the year stage
    [horizonTopRef.current, horizonBotRef.current].forEach((line) => {
      if (!line) return;
      gsap.killTweensOf(line);
      gsap.fromTo(
        line,
        { scaleX: 0.65, opacity: 0.85 },
        { scaleX: 1, opacity: 0.35, duration: 0.48, ease: "power3.out" }
      );
    });

    // 3. Per-digit 3D warp-in with luminous cobalt flash
    digits.forEach((d, i) => {
      const el = digitRefs.current[i];
      if (!el) return;
      gsap.killTweensOf(el);

      if (prevStr[i] !== d) {
        gsap.fromTo(
          el,
          {
            yPercent: 85,
            z: -140,
            rotateX: -48,
            scale: 0.78,
            opacity: 0,
            filter: "blur(14px)",
            textShadow: "0 0 48px rgba(140,200,255,0.9)",
          },
          {
            yPercent: 0,
            z: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            textShadow: "0 12px 48px rgba(39,75,219,0.45)",
            duration: 0.5,
            delay: i * 0.035,
            ease: "expo.out",
          }
        );
      } else {
        gsap.fromTo(
          el,
          { z: -32, scale: 0.94, opacity: 0.72 },
          { z: 0, scale: 1, opacity: 1, duration: 0.38, ease: "power3.out" }
        );
      }
    });
  }, [year]); // eslint-disable-line react-hooks/exhaustive-deps

  const font = year === START ? "Abril Fatface" : FONTS[(year - START) % FONTS.length];
  const note =
    year === START ? "Where it all began."
      : year === END ? "A decade, and counting."
        : "Ten years in the making";
  const shade = clamp((p - 0.45) / 0.2);

  return (
    <section className="yh" ref={run}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="yh-pin" ref={pin}>
        <div className="theme-binary-bg" aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.72 }} />
        <div className="yh-grid" aria-hidden="true" style={{ opacity: 1 - shade * 0.5 }} />

        <div className="yh-c yh-navy" style={{ opacity: shade }} />

        <div className="yh-c" style={{
          opacity: 1 - clamp((p - 0.76) / 0.08),
        }}>
          <div className="yh-aura" aria-hidden="true" />

          <div className="yh-brand">
            <span className="yh-dot" aria-hidden="true" />
            <span>Empire AE</span>
          </div>

          <div className="yh-year-stage">
            <div ref={horizonTopRef} className="yh-horizon yh-horizon-top" aria-hidden="true" />
            <div ref={horizonBotRef} className="yh-horizon yh-horizon-bot" aria-hidden="true" />

            {/* Time-tunnel depth echo */}
            <div
              ref={echoRef}
              className="yh-year-echo"
              aria-hidden="true"
              style={{
                fontFamily: year === END ? "Syne" : font,
                fontSize: WIDE.includes(font) ? "clamp(64px,18vw,260px)" : undefined,
              }}
            >
              {year}
            </div>

            <div
              className="yh-year"
              role="img"
              aria-label={String(year)}
              style={{
                fontFamily: year === END ? "Syne" : font,
                fontSize: WIDE.includes(font) ? "clamp(64px,18vw,260px)" : undefined,
              }}
            >
              {digits.map((d, i) => (
                <span key={i} className="yh-digit-slot">
                  <span
                    ref={(el) => {
                      digitRefs.current[i] = el;
                    }}
                    className="yh-digit-char"
                  >
                    {d}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <p key={note} className="yh-note yh-note-in" aria-live="polite">{note}</p>
        </div>

        <div className="yh-c yh-end" style={{ clipPath: `circle(${clamp((p - 0.76) / 0.18) * 100}% at 50% 50%)` }}>
          <div className="theme-binary-bg" aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.65 }} />
          <div className="yh-end-glow" aria-hidden="true" />
          <div className="yh-end-grid">
            <div className="yh-end-showcase">
              <div className="yh-end-side">
                <img src="/images/innovation.jpg" alt="10 Years of innovation and excellence" />
              </div>
              <div className="yh-end-main">
                <img src="/images/glass.jpg" alt="Blue glass shapes from Empire AE’s 10-year post" />
              </div>
              <div className="yh-end-side">
                <img src="/images/brand.jpg" alt="Empire AE 10-year brand mark" />
              </div>
            </div>
            <h1>Empire AE</h1>
            <p>10 years of innovation and excellence</p>
            <a
              href="#services"
              style={{
                marginTop: 6,
                fontSize: 12,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#8cc8ff",
                textDecoration: "none",
                opacity: clamp((p - 0.88) / 0.1),
              }}
            >
              Scroll to explore ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
