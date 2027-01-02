import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import PageHeader from "../../components/PageHeader";
import ScrollReveal from "../../components/ScrollReveal";
import ThreeCanvas from "../../components/ThreeCanvas";
import { PROCESS_STEPS, SERVICES_DATA } from "../../lib/servicesData";

export function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service | Empire AE" };
  }
  return {
    title: `${service.title} | Empire AE`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <main className="relative min-h-screen bg-[#02040d] text-[#eef4ff]">
      <ThreeCanvas />
      <Navbar />

      <div className="relative z-10">
        <PageHeader
          eyebrow={`${service.num} • ${service.tagline}`}
          title={service.title}
          description={service.heroSummary}
        />

        <ScrollReveal className="mx-auto max-w-7xl space-y-16 px-5 pb-24 sm:px-8">
          {/* Outcomes */}
          <div className="sr-item grid gap-5 sm:grid-cols-3">
            {service.outcomes.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-[#8cc8ff]/20 bg-[#050c26]/70 p-7 backdrop-blur-xl"
              >
                <div className="bg-gradient-to-r from-white to-[#8cc8ff] bg-clip-text text-4xl font-extrabold text-transparent">
                  {item.metric}
                </div>
                <div className="mt-2 text-sm text-[#b8d7ff]/80">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Deliverables + Stack */}
          <div className="sr-item grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#8cc8ff]/20 bg-[#050c26]/70 p-8 backdrop-blur-xl lg:col-span-7">
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                What&apos;s Included
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-[#dbeeff]/85 sm:text-base">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#8cc8ff] shadow-[0_0_10px_#8cc8ff]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#8cc8ff]/20 bg-[#050c26]/70 p-8 backdrop-blur-xl lg:col-span-5">
              <div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Core Stack &amp; Tooling
                </h2>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#8cc8ff]/25 bg-[#0c1d5c]/60 px-4 py-1.5 text-xs font-medium text-[#eef4ff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#274bdb] to-[#4c82ff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(39,75,219,0.5)] transition-transform hover:scale-[1.02]"
                >
                  Start a {service.shortTitle} Project
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Delivery Process */}
          <div className="sr-item">
            <h2 className="mb-8 text-2xl font-bold text-white sm:text-3xl">
              How We Execute
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="rounded-3xl border border-[#8cc8ff]/16 bg-[#050c26]/65 p-6 backdrop-blur-xl"
                >
                  <span className="font-mono text-xs font-bold text-[#8cc8ff]">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b8d7ff]/75">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Explore Other Services */}
          <div className="sr-item">
            <h2 className="mb-6 text-xl font-bold text-white">
              Explore Other Disciplines
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="rounded-2xl border border-[#8cc8ff]/15 bg-[#050c26]/60 p-5 backdrop-blur-md transition-all hover:border-[#8cc8ff]/45 hover:bg-[#081542]/75"
                >
                  <span className="font-mono text-xs text-[#8cc8ff]">
                    {other.num}
                  </span>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {other.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <Footer />
      </div>
    </main>
  );
}
