import Image from "next/image";
import Link from "next/link";
import { SERVICES_DATA } from "../lib/servicesData";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#8cc8ff]/15 bg-[#02040d]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#eef4ff] uppercase"
            >
              <span className="relative block h-9 w-9 overflow-hidden rounded-lg border border-[#8cc8ff]/25 bg-[#081238]/60 p-1">
                <Image
                  src="/logo.png"
                  alt="Empire AE"
                  fill
                  sizes="36px"
                  className="object-contain p-1"
                />
              </span>
              <span>Empire AE</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b8d7ff]/75">
              Ten years of engineering digital empires—uniting mobile apps,
              modern websites, technical SEO, digital marketing, and graphics
              design.
            </p>
            <p className="mt-4 font-mono text-xs tracking-[0.18em] text-[#8cc8ff]/80 uppercase">
              2017 – 2027 • 10 Years of Innovation
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#8cc8ff] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b8d7ff]/80">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#8cc8ff] uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b8d7ff]/80">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="transition-colors hover:text-white"
                >
                  Work &amp; Craft
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#8cc8ff]/10 pt-8 text-xs text-[#b8d7ff]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Empire AE. All rights reserved.</p>
          <p>
            Mobile Apps • Websites • SEO • Digital Marketing • Graphics Design
          </p>
        </div>
      </div>
    </footer>
  );
}
