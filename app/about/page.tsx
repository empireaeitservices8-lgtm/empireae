import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import ScrollReveal from "../components/ScrollReveal";
import ThreeCanvas from "../components/ThreeCanvas";
import { PROCESS_STEPS } from "../lib/servicesData";

export const metadata: Metadata = {
  title: "About Us | Empire AE",
  description:
    "Ten years of innovation and excellence across mobile application development, website development, SEO optimisation, digital marketing, and graphics design.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#02040d] text-[#eef4ff]">
      <ThreeCanvas />
      <Navbar />

      <div className="relative z-10">
        <PageHeader
          eyebrow="2017 – 2027 • Our Story"
          title="A Decade of"
          accent="Innovation & Excellence."
          description="Founded in 2017, Empire AE has spent ten years helping ambitious brands launch standout mobile apps, fast websites, top-ranking SEO engines, and bold visual identities."
        />

        <ScrollReveal className="mx-auto max-w-7xl space-y-20 px-5 pb-24 sm:px-8">
          <div className="sr-item grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="text-2xl font-bold text-white sm:text-4xl">
                Built on Cross-Disciplinary Craft
              </h2>
              <p className="text-base leading-relaxed text-[#b8d7ff]/80">
                Most agencies separate design, engineering, and marketing into
                silos. We built Empire AE around the opposite belief: when your
                mobile app, website, technical SEO, paid acquisition, and
                graphics design share one vision, every launch compounds faster.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/services"
                  className="rounded-full bg-gradient-to-r from-[#274bdb] to-[#4c82ff] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-[#8cc8ff]/30 bg-[#081238]/60 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#dbeeff] uppercase"
                >
                  Talk With Us
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#8cc8ff]/25">
                <Image
                  src="/images/innovation.jpg"
                  alt="10 Years of innovation and excellence"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-3xl border border-[#8cc8ff]/25">
                <Image
                  src="/images/brand.jpg"
                  alt="Empire AE brand mark"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="sr-item">
            <h2 className="mb-8 text-2xl font-bold text-white sm:text-4xl">
              Our 4-Step Delivery Model
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-[#8cc8ff]/16 bg-[#050c26]/65 p-7 backdrop-blur-xl"
                >
                  <span className="font-mono text-xs font-bold text-[#8cc8ff]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#b8d7ff]/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <Footer />
      </div>
    </main>
  );
}
