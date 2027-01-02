"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SERVICES_DATA } from "../lib/servicesData";
import Footer from "./Footer";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_WORDS =
  "For ten years we have engineered mobile apps, bespoke websites, search engines, growth campaigns, and bold visual identities from one unified studio.".split(
    " "
  );

const JOURNEY_CHAPTERS = [
  {
    num: "01",
    year: "2017",
    title: "The spark",
    text: "Two laptops, a shared obsession with clean interfaces, and a belief that software should feel alive.",
  },
  {
    num: "02",
    year: "2018",
    title: "Day one",
    text: "Registered the studio, shipped our first production web platform, and set our zero-compromise craft bar.",
  },
  {
    num: "03",
    year: "2020",
    title: "First win",
    text: "Crossed 100k+ mobile app downloads and proved that performance engineering and design multiply ROI.",
  },
  {
    num: "04",
    year: "2022",
    title: "Hardest moment",
    text: "Rebuilt our entire delivery pipeline under tight deadlines—emerging sharper, faster, and full-stack.",
  },
  {
    num: "05",
    year: "2024",
    title: "Growth",
    text: "Expanded into technical SEO, paid acquisition, and 3D brand systems to own the entire digital funnel.",
  },
  {
    num: "06",
    year: "2027",
    title: "Next 10 years",
    text: "Spatial web, AI-native mobile products, and category-defining brands built for the decade ahead.",
  },
];

const CEO_QUOTE_LINES = [
  "We never set out to build",
  "just another agency.",
  "We built a studio where code,",
  "brand design, and growth",
  "move as one organism.",
];

export default function HomepageSections() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop } = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
        };

        // 1. About: words light up on scroll (opacity only) + 3 photo layers at different speeds
        gsap.fromTo(
          ".hp-about-word",
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: ".hp-about-text",
              start: "top 82%",
              end: "bottom 42%",
              scrub: 0.8,
            },
          }
        );

        const depthScale = isDesktop ? 1 : 0.35;

        gsap.fromTo(
          ".hp-about-photo-1",
          { yPercent: 18 * depthScale },
          {
            yPercent: -22 * depthScale,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".hp-about-photo-2",
          { yPercent: -14 * depthScale },
          {
            yPercent: 26 * depthScale,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".hp-about-photo-3",
          { yPercent: 30 * depthScale },
          {
            yPercent: -34 * depthScale,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        // 2. Journey: pin on desktop; 6 chapter cards fly forward from depth (translateZ + slight rotateY)
        const journeyCards = gsap.utils.toArray<HTMLElement>(".hp-journey-card");
        if (isDesktop) {
          const journeyTl = gsap.timeline({
            scrollTrigger: {
              trigger: "#journey",
              pin: true,
              start: "top top",
              end: "+=2200",
              scrub: 1,
              anticipatePin: 1,
            },
          });

          journeyCards.forEach((card, i) => {
            const tilt = i % 2 === 0 ? -14 : 14;
            journeyTl.fromTo(
              card,
              {
                z: -560,
                rotateY: tilt,
                scale: 0.62,
                opacity: 0,
              },
              {
                z: 0,
                rotateY: 0,
                scale: 1,
                opacity: 1,
                duration: 0.9,
                ease: "power2.out",
              },
              i * 0.28
            );
          });
        } else {
          // Mobile: no pinning, reduced depth
          journeyCards.forEach((card, i) => {
            const tilt = i % 2 === 0 ? -4 : 4;
            gsap.fromTo(
              card,
              { z: -90, rotateY: tilt, y: 28, opacity: 0 },
              {
                z: 0,
                rotateY: 0,
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });
        }

        // 3. CEO story: portrait with layered depth; quote reveals line by line
        gsap.fromTo(
          ".hp-ceo-bg-layer",
          { yPercent: 18 * depthScale, z: isDesktop ? -60 : -20 },
          {
            yPercent: -18 * depthScale,
            z: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#ceo-story",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".hp-ceo-portrait",
          { yPercent: 10 * depthScale },
          {
            yPercent: -12 * depthScale,
            ease: "none",
            scrollTrigger: {
              trigger: "#ceo-story",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".hp-ceo-badge",
          { yPercent: 28 * depthScale },
          {
            yPercent: -28 * depthScale,
            ease: "none",
            scrollTrigger: {
              trigger: "#ceo-story",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          ".hp-ceo-line",
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".hp-ceo-quote",
              start: "top 82%",
              once: true,
            },
          }
        );

        // 4. Services: cards stack over each other, tilting back as the next arrives
        const serviceCards = gsap.utils.toArray<HTMLElement>(".hp-stack-card");
        if (isDesktop) {
          serviceCards.forEach((card, i) => {
            const nextCard = serviceCards[i + 1];
            if (!nextCard) return;

            gsap.fromTo(
              card,
              { rotateX: 0, scale: 1, y: 0, opacity: 1 },
              {
                rotateX: -9,
                scale: 0.92,
                y: -14,
                opacity: 0.45,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 85%",
                  end: "top 25%",
                  scrub: true,
                },
              }
            );
          });
        } else {
          serviceCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });
        }
      },
      root
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative z-10 bg-[#05061a]/55 text-[#BFE3FF]"
    >
      {/* 1. About: Words light up on scroll + 3 photo layers moving at different speeds */}
      <section
        id="about"
        className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40"
      >
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#BFE3FF]/20 bg-[#05061a]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#BFE3FF] uppercase backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FF6B2C] shadow-[0_0_12px_#FF6B2C]" />
              01 / About Empire AE
            </div>

            <h2
              className="text-4xl leading-[1.04] font-extrabold tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Built for{" "}
              <span className="bg-gradient-to-r from-[#BFE3FF] via-[#2B3BFF] to-[#FF6B2C] bg-clip-text text-transparent">
                Next-Gen
              </span>{" "}
              Digital Craft.
            </h2>

            <p className="hp-about-text mt-8 text-xl leading-relaxed font-medium text-white sm:text-2xl lg:text-3xl">
              {ABOUT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="hp-about-word inline-block will-change-[opacity]"
                >
                  {word}&nbsp;
                </span>
              ))}
            </p>
          </div>

          {/* 3 Layered Parallax Photos */}
          <div
            className="relative h-[440px] sm:h-[540px] lg:col-span-6"
            style={{ perspective: "1200px" }}
          >
            {/* Layer 1: Back slow cobalt-tinted frame */}
            <div className="hp-about-photo-1 absolute top-2 left-2 h-64 w-52 overflow-hidden rounded-3xl border border-[#2B3BFF]/40 bg-[#05061a]/70 shadow-[0_24px_70px_rgba(5,6,26,0.9)] backdrop-blur-xl will-change-transform sm:h-80 sm:w-64">
              <Image
                src="/images/innovation.jpg"
                alt="10 years of innovation placeholder"
                fill
                sizes="(max-width: 768px) 208px, 256px"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05061a]/80 via-transparent to-transparent" />
            </div>

            {/* Layer 2: Mid hero sculpture */}
            <div className="hp-about-photo-2 absolute top-16 right-2 z-10 h-72 w-56 overflow-hidden rounded-3xl border border-[#BFE3FF]/30 bg-[#05061a]/75 shadow-[0_28px_80px_rgba(43,59,255,0.35)] backdrop-blur-xl will-change-transform sm:right-6 sm:h-88 sm:w-72">
              <Image
                src="/images/glass.jpg"
                alt="3D glass sculpture placeholder"
                fill
                sizes="(max-width: 768px) 224px, 288px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05061a]/75 via-transparent to-transparent" />
            </div>

            {/* Layer 3: Foreground fast accent card */}
            <div className="hp-about-photo-3 absolute bottom-2 left-12 z-20 h-44 w-56 overflow-hidden rounded-2xl border border-[#FF6B2C]/45 bg-[#05061a]/85 p-2 shadow-[0_20px_60px_rgba(255,107,44,0.22)] backdrop-blur-xl will-change-transform sm:left-20 sm:h-52 sm:w-68">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/brand.jpg"
                  alt="Empire AE brand mark placeholder"
                  fill
                  sizes="(max-width: 768px) 224px, 272px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Journey: Pinned on desktop; 6 chapter cards fly forward from depth */}
      <section
        id="journey"
        className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 py-24 sm:px-8"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#BFE3FF]/20 bg-[#05061a]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#BFE3FF] uppercase backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#2B3BFF] shadow-[0_0_12px_#2B3BFF]" />
                02 / The Journey
              </div>
              <h2
                className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Six Chapters in Motion
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#BFE3FF]/75">
              2017 to 2027—every milestone engineered into our DNA.
            </p>
          </div>

          <div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            {JOURNEY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.num}
                className="hp-journey-card rounded-3xl border border-[#BFE3FF]/20 bg-[#05061a]/75 p-7 shadow-[0_24px_70px_rgba(5,6,26,0.85)] backdrop-blur-xl will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF6B2C]">
                    CHAPTER {chapter.num}
                  </span>
                  <span className="rounded-full border border-[#2B3BFF]/40 bg-[#2B3BFF]/15 px-3 py-0.5 font-mono text-xs text-[#BFE3FF]">
                    {chapter.year}
                  </span>
                </div>
                <h3
                  className="mt-5 text-2xl font-bold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {chapter.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#BFE3FF]/80">
                  {chapter.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CEO Story: Portrait with layered depth; quote reveals line by line */}
      <section
        id="ceo-story"
        className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40"
      >
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Layered Depth Portrait */}
          <div
            className="relative mx-auto h-[420px] w-full max-w-[380px] sm:h-[480px] lg:col-span-5"
            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
          >
            <div className="hp-ceo-bg-layer absolute -inset-4 rounded-[2rem] border border-[#2B3BFF]/35 bg-gradient-to-br from-[#2B3BFF]/20 via-[#05061a]/60 to-[#FF6B2C]/15 backdrop-blur-xl will-change-transform" />

            <div className="hp-ceo-portrait relative h-full w-full overflow-hidden rounded-[1.75rem] border border-[#BFE3FF]/30 bg-[#05061a] shadow-[0_28px_80px_rgba(5,6,26,0.9)] will-change-transform">
              <Image
                src="/images/brand.jpg"
                alt="Founder & CEO portrait placeholder"
                fill
                sizes="(max-width: 1024px) 380px, 420px"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05061a] via-[#05061a]/20 to-transparent" />
              <div className="absolute right-6 bottom-6 left-6">
                <div
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  A. Founder
                </div>
                <div className="mt-1 text-xs tracking-[0.18em] text-[#BFE3FF]/75 uppercase">
                  Founder &amp; CEO • Placeholder Portrait
                </div>
              </div>
            </div>

            <div className="hp-ceo-badge absolute -right-4 -bottom-4 rounded-2xl border border-[#FF6B2C]/45 bg-[#05061a]/90 px-5 py-3 shadow-[0_16px_40px_rgba(255,107,44,0.2)] backdrop-blur-xl will-change-transform">
              <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#FF6B2C] uppercase">
                10 Years Strong
              </span>
            </div>
          </div>

          {/* Line-by-line Quote Reveal */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#BFE3FF]/20 bg-[#05061a]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#BFE3FF] uppercase backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FF6B2C] shadow-[0_0_12px_#FF6B2C]" />
              03 / Founder&apos;s Note
            </div>

            <blockquote
              className="hp-ceo-quote space-y-1 text-3xl leading-[1.16] font-extrabold tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {CEO_QUOTE_LINES.map((line) => (
                <span key={line} className="block overflow-hidden">
                  <span className="hp-ceo-line block will-change-transform">
                    {line}
                  </span>
                </span>
              ))}
            </blockquote>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-[#BFE3FF]/75">
              Placeholder founder story—from late-night prototypes in 2017 to
              shipping mobile apps, websites, SEO engines, and brand systems
              for ambitious teams worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Services: Cards stack over each other, tilting back as the next arrives */}
      <section
        id="services"
        className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40"
      >
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#BFE3FF]/20 bg-[#05061a]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#BFE3FF] uppercase backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#2B3BFF] shadow-[0_0_12px_#2B3BFF]" />
              04 / Core Services
            </div>
            <h2
              className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              What We Engineer
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs font-semibold tracking-[0.18em] text-[#FF6B2C] uppercase transition-colors hover:text-white"
          >
            View All Services →
          </Link>
        </div>

        <div
          className="space-y-8 md:space-y-24"
          style={{ perspective: "1400px" }}
        >
          {SERVICES_DATA.map((service, i) => (
            <div
              key={service.slug}
              className="hp-stack-card md:sticky"
              style={{
                top: `${104 + i * 20}px`,
                transformOrigin: "50% 0%",
                transformStyle: "preserve-3d",
              }}
            >
              <Link
                href={`/services/${service.slug}`}
                className="group relative block overflow-hidden rounded-[2rem] border border-[#BFE3FF]/25 bg-[#05061a]/85 p-8 shadow-[0_30px_90px_rgba(5,6,26,0.95)] backdrop-blur-2xl transition-colors duration-300 hover:border-[#2B3BFF] sm:p-12"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#FF6B2C]">
                    {service.num} / SERVICE
                  </span>
                  <span className="rounded-full border border-[#2B3BFF]/45 bg-[#2B3BFF]/15 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#BFE3FF] uppercase">
                    {service.tagline}
                  </span>
                </div>

                <h3
                  className="mt-7 text-3xl font-extrabold text-white transition-colors group-hover:text-[#BFE3FF] sm:text-5xl"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {service.title}
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#BFE3FF]/80 sm:text-lg">
                  {service.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#BFE3FF]/15 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#BFE3FF]/20 bg-[#0c143d]/60 px-3.5 py-1 text-xs font-medium text-[#BFE3FF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold tracking-[0.16em] text-[#FF6B2C] uppercase">
                    Explore →
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
