"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled || menuOpen || pathname !== "/"
          ? "border-b border-[#8cc8ff]/15 bg-[#02040d]/80 py-3 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-[#eef4ff] uppercase"
        >
          <span
            data-preloader-logo-target
            className="relative block h-9 w-9 overflow-hidden rounded-lg border border-[#8cc8ff]/25 bg-[#081238]/60 p-1 transition-transform duration-300 group-hover:scale-105"
          >
            <Image
              src="/logo.png"
              alt="Empire AE"
              fill
              sizes="36px"
              className="object-contain p-1"
            />
          </span>
          <span className="hidden sm:inline">Empire AE</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#b8d7ff]/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="rounded-full border border-[#8cc8ff]/35 bg-gradient-to-r from-[#274bdb] to-[#3b6bf5] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(39,75,219,0.45)] transition-all hover:border-[#8cc8ff]/70 hover:shadow-[0_0_32px_rgba(140,200,255,0.55)] sm:px-5"
          >
            Start a Project
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#8cc8ff]/25 bg-[#081238]/60 text-[#eef4ff] md:hidden"
          >
            <span className="text-base leading-none">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#8cc8ff]/15 bg-[#02040d]/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                    active
                      ? "bg-[#0c1d5c]/60 text-white"
                      : "text-[#b8d7ff]/80 hover:bg-[#081238]/50 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
