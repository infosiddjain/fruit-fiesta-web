import type { Metadata } from "next";
import Link from "next/link";
import { LuBug, LuClock, LuLightbulb, LuMail, LuMessageSquare, LuShieldCheck } from "react-icons/lu";
import { ContactForm } from "../components/ContactForm";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { SocialLinks } from "../components/SocialLinks";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, bug reports or an idea for a new fruit game? Send the Fruit Fiesta team a message.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", siteName: "Fruit Fiesta", url: "/contact", images: "/opengraph-image.png", title: "Contact — Fruit Fiesta", description: "Questions, bug reports or an idea for a new fruit game? Send the Fruit Fiesta team a message." },
  twitter: { card: "summary_large_image", images: "/opengraph-image.png", title: "Contact — Fruit Fiesta", description: "Questions, bug reports or an idea for a new fruit game? Send the Fruit Fiesta team a message." },
};

const REASONS = [
  { Icon: LuMessageSquare, title: "Feedback", body: "Tell us what you love and what could be better." },
  { Icon: LuBug, title: "Bug reports", body: "Include your device and what you were doing." },
  { Icon: LuLightbulb, title: "Game ideas", body: "Dream up the next fruit game with us." },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="relative flex-1 overflow-x-hidden px-6 pb-24 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-blush/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sienna shadow-sm ring-1 ring-gilt/50">
              <LuMail className="h-3.5 w-3.5" /> Contact
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-noir sm:text-5xl">
              We&apos;d love to <span className="italic text-crimson">hear</span> from you.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-mauve">
              Found a bug, have an idea for a new fruit game, or just want to say hi? Send us a note and a real person will reply.
            </p>

            <ul className="mt-8 space-y-3">
              {REASONS.map(({ Icon, title, body }) => (
                <li key={title} className="flex items-start gap-4 rounded-2xl bg-ivory/70 p-4 ring-1 ring-gilt/20">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-noir">{title}</span>
                    <span className="block text-sm text-mauve">{body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <a href={`mailto:${SITE.email}`} className="mt-6 flex items-center gap-4 rounded-3xl bg-noir p-5 text-cream ring-1 ring-gilt/40 transition hover:-translate-y-0.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-burgundy text-gilt">
                <LuMail className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-gilt">Prefer email?</span>
                <span className="block font-display text-lg font-bold">{SITE.email}</span>
              </span>
            </a>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mauve">
              <p className="flex items-center gap-2">
                <LuClock className="h-4 w-4" /> Replies within 2 business days
              </p>
              <Link href="/privacy" className="flex items-center gap-2 underline-offset-4 hover:text-crimson hover:underline">
                <LuShieldCheck className="h-4 w-4" /> How we handle your message
              </Link>
            </div>
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-mauve">Follow us</p>
              <SocialLinks light />
            </div>
          </div>
          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
