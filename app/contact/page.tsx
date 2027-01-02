"use client";

import { useState, type FormEvent } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import ThreeCanvas from "../components/ThreeCanvas";
import { SERVICES_DATA } from "../lib/servicesData";

const BUDGET_OPTIONS = [
  "$5k – $15k",
  "$15k – $35k",
  "$35k – $75k",
  "$75k+",
];

export default function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    SERVICES_DATA[0].title,
  ]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title)
        ? prev.length > 1
          ? prev.filter((item) => item !== title)
          : prev
        : [...prev, title]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="relative min-h-screen bg-[#02040d] text-[#eef4ff]">
      <ThreeCanvas />
      <Navbar />

      <div className="relative z-10">
        <PageHeader
          eyebrow="Start a Project"
          title="Let's Build"
          accent="Your Next Milestone."
          description="Tell us what you're launching—mobile app, website, SEO growth, digital marketing, or brand design—and our team will respond within 24 hours."
        />

        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-[2rem] border border-[#8cc8ff]/22 bg-[#050c26]/75 p-7 backdrop-blur-xl sm:p-10 lg:col-span-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#8cc8ff]/40 bg-[#274bdb]/35 text-2xl text-[#8cc8ff]">
                    ✓
                  </div>
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    Project Brief Received
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#b8d7ff]/80">
                    Thanks{name ? `, ${name}` : ""}. Our strategy and
                    engineering leads will review your brief for{" "}
                    <span className="text-white">
                      {selectedServices.join(", ")}
                    </span>{" "}
                    and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 cursor-pointer rounded-full border border-[#8cc8ff]/35 px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#eef4ff] uppercase transition-colors hover:border-[#8cc8ff]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div>
                    <label className="block text-xs font-semibold tracking-[0.18em] text-[#8cc8ff] uppercase">
                      Select Services
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {SERVICES_DATA.map((service) => {
                        const active = selectedServices.includes(service.title);
                        return (
                          <button
                            key={service.slug}
                            type="button"
                            onClick={() => toggleService(service.title)}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                              active
                                ? "border-[#8cc8ff] bg-[#274bdb] text-white shadow-[0_0_20px_rgba(39,75,219,0.5)]"
                                : "border-[#8cc8ff]/25 bg-[#081238]/60 text-[#b8d7ff] hover:border-[#8cc8ff]/55"
                            }`}
                          >
                            {service.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold tracking-[0.18em] text-[#8cc8ff] uppercase">
                      Estimated Budget
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {BUDGET_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setBudget(option)}
                          className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                            budget === option
                              ? "border-[#8cc8ff] bg-[#0c1d5c] text-white"
                              : "border-[#8cc8ff]/20 bg-[#081238]/50 text-[#b8d7ff]/80 hover:border-[#8cc8ff]/45"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#b8d7ff] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-2 w-full rounded-xl border border-[#8cc8ff]/20 bg-[#020616]/80 px-4 py-3 text-sm text-white placeholder-[#b8d7ff]/35 outline-none focus:border-[#8cc8ff]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#b8d7ff] uppercase"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-xl border border-[#8cc8ff]/20 bg-[#020616]/80 px-4 py-3 text-sm text-white placeholder-[#b8d7ff]/35 outline-none focus:border-[#8cc8ff]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-semibold tracking-[0.16em] text-[#b8d7ff] uppercase"
                    >
                      Project Goals &amp; Timeline
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your target launch date, key features, or growth goals..."
                      className="mt-2 w-full rounded-xl border border-[#8cc8ff]/20 bg-[#020616]/80 px-4 py-3 text-sm text-white placeholder-[#b8d7ff]/35 outline-none focus:border-[#8cc8ff]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#274bdb] to-[#4c82ff] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(39,75,219,0.55)] transition-transform hover:scale-[1.02]"
                  >
                    Submit Project Brief
                    <span aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-[#8cc8ff]/20 bg-[#050c26]/70 p-7 backdrop-blur-xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#8cc8ff] uppercase">
                  Direct Channels
                </p>
                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <div className="text-xs text-[#b8d7ff]/60">Email</div>
                    <a
                      href="mailto:hello@empireae.com"
                      className="font-semibold text-white hover:text-[#8cc8ff]"
                    >
                      hello@empireae.com
                    </a>
                  </div>
                  <div>
                    <div className="text-xs text-[#b8d7ff]/60">Availability</div>
                    <div className="font-medium text-[#dbeeff]">
                      Worldwide • Mon–Sat
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#b8d7ff]/60">Response SLA</div>
                    <div className="font-medium text-[#dbeeff]">
                      Under 24 Hours
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
