import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import ScrollReveal from "../components/ScrollReveal";
import ThreeCanvas from "../components/ThreeCanvas";
import { CASE_STUDIES } from "../lib/servicesData";

export const metadata: Metadata = {
  title: "Work & Craft | Empire AE",
  description:
    "Selected case studies and 10 years of visual craft across mobile apps, websites, SEO, digital marketing, and graphics design.",
};

export default function WorkPage() {
  return (
    <main className="relative min-h-screen bg-[#02040d] text-[#eef4ff]">
      <ThreeCanvas />
      <Navbar />

      <div className="relative z-10">
        <PageHeader
          eyebrow="Selected Work • 2017 – 2027"
          title="Crafted to"
          accent="Stand Out & Scale."
          description="A look at how we combine 3D art direction, mobile and web engineering, and search-led growth to build category leaders."
        />

        <ScrollReveal className="mx-auto max-w-7xl space-y-12 px-5 pb-24 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.title}
                className="sr-item group overflow-hidden rounded-3xl border border-[#8cc8ff]/20 bg-[#050c26]/70 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8cc8ff]/45"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02040d] via-transparent to-transparent" />
                </div>

                <div className="p-7">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#8cc8ff] uppercase">
                    {study.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {study.title}
                  </h2>
                  <p className="mt-2 font-mono text-xs text-[#9dd0ff]">
                    {study.result}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#b8d7ff]/80">
                    {study.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="sr-item flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#8cc8ff]/25 bg-gradient-to-r from-[#0a1647]/80 to-[#050b24]/85 p-8 backdrop-blur-xl sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Have a flagship product in mind?
              </h2>
              <p className="mt-2 text-sm text-[#b8d7ff]/80">
                Let&apos;s architect your next app, website, or growth campaign.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-gradient-to-r from-[#274bdb] to-[#4c82ff] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(39,75,219,0.5)] transition-transform hover:scale-[1.02]"
            >
              Start a Project →
            </Link>
          </div>
        </ScrollReveal>

        <Footer />
      </div>
    </main>
  );
}
