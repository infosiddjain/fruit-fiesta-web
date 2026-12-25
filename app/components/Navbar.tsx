"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/#today", label: "Today" },
  { href: "/#games", label: "Games" },
  { href: "/#play", label: "Play now" },
  { href: "/#features", label: "Features" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled || open ? "bg-ivory/90 shadow-[0_10px_30px_-12px_rgba(46,19,22,0.18)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <Link href="/" aria-label="Fruit Fiesta home" onClick={() => setOpen(false)}>
          <Logo size={38} />
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-full px-4 py-2 text-sm font-semibold text-mauve transition hover:bg-cream hover:text-noir">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#download"
          className="hidden items-center gap-2 rounded-full bg-wine px-5 py-2.5 text-sm font-bold text-ivory transition hover:-translate-y-0.5 hover:bg-noir md:inline-flex"
        >
          <LuDownload className="h-4 w-4" /> Get the app
        </Link>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-noir shadow-sm md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
        </button>
      </nav>
      {open ? (
        <div className="mx-auto mt-2 max-w-6xl animate-pop rounded-3xl bg-ivory p-3 shadow-xl md:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold text-wine hover:bg-cream">
              {l.label}
            </Link>
          ))}
          <Link href="/#download" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-crimson px-4 py-3 font-bold text-ivory">
            <LuDownload className="h-4 w-4" /> Get the app
          </Link>
        </div>
      ) : null}
    </header>
  );
}
