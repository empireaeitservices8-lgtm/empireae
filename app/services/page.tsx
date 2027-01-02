import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import ScrollReveal from "../components/ScrollReveal";
import ThreeCanvas from "../components/ThreeCanvas";
import { SERVICES_DATA } from "../lib/servicesData";

export const metadata: Metadata = {
  title: "Services | Empire AE",
  description:
    "Mobile Application Development, Website Development, SEO Optimisation, Digital Marketing, and Graphics Design by Empire AE.",
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-[#02040d] text-[#eef4ff]">
      <ThreeCanvas />
      <Navbar />

      <div className="relative z-10">
        <PageHeader
          eyebrow="Our Capabilities"
          title="Five Disciplines."
          accent="One Unified Engine."
          description="Every digital product, search campaign, and visual identity we craft is engineered to reinforce the rest—driving speed, authority, and measurable growth."
        />

        <ScrollReveal className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="space-y-8">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.slug}
                className="sr-item group relative overflow-hidden rounded-[2rem] border border-[#8cc8ff]/20 bg-[#050c26]/70 p-7 backdrop-blur-xl transition-all duration-300 hover:border-[#8cc8ff]/45 hover:bg-[#081542]/80 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#8cc8ff]">
                        {service.num}
                      </span>
                      <span className="text-xs font-medium tracking-[0.16em] text-[#b8d7ff]/70 uppercase">
                        {service.tagline}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-white sm:text-4xl">
                      {service.title}
                    </h2>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#b8d7ff]/80 sm:text-base">
                      {service.heroSummary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#8cc8ff]/20 bg-[#0c1d5c]/50 px-3 py-1 text-xs font-medium text-[#dbeeff]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 border-t border-[#8cc8ff]/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <ul className="space-y-2.5 text-sm text-[#dbeeff]/85">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8cc8ff]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#274bdb] to-[#4c82ff] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-[0_0_24px_rgba(39,75,219,0.45)] transition-transform hover:scale-[1.02]"
                      >
                        Explore {service.shortTitle}
                        <span aria-hidden="true">→</span>
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center rounded-full border border-[#8cc8ff]/30 bg-[#081238]/60 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#dbeeff] uppercase transition-colors hover:border-[#8cc8ff]/60 hover:text-white"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>

        <Footer />
      </div>
    </main>
  );
}
