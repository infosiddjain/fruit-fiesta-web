import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft, LuMail, LuShieldCheck } from "react-icons/lu";
import { Footer } from "../components/Footer";
import { Logo } from "../components/Logo";
import { PRIVACY_SECTIONS, PRIVACY_UPDATED, SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Fruit Fiesta handles your data: no accounts, no ads, no tracking. Your progress stays on your device.",
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", siteName: "Fruit Fiesta", url: "/privacy", images: "/opengraph-image.png", title: "Privacy Policy | Fruit Fiesta", description: "How Fruit Fiesta handles your data: no accounts, no ads, no tracking. Your progress stays on your device." },
  twitter: { card: "summary_large_image", images: "/opengraph-image.png", title: "Privacy Policy | Fruit Fiesta", description: "How Fruit Fiesta handles your data: no accounts, no ads, no tracking. Your progress stays on your device." },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ivory/60 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" aria-label="Fruit Fiesta home">
            <Logo size={36} />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2 text-sm font-bold text-wine shadow-sm transition hover:-translate-x-0.5">
            <LuArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-burgundy px-8 py-12 text-ivory sm:px-12">
            <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ivory/10" />
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ivory/15">
              <LuShieldCheck className="h-7 w-7" />
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
            <p className="mt-3 max-w-2xl text-lg text-ivory/85">
              No accounts, no ads, no tracking. Your progress stays on your device. Here are the details.
            </p>
            <p className="mt-6 text-sm font-semibold text-ivory/70">Last updated {PRIVACY_UPDATED}</p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
            <nav aria-label="Contents" className="lg:sticky lg:top-28 lg:self-start">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-mauve">On this page</p>
              <ol className="space-y-1">
                {PRIVACY_SECTIONS.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-wine transition hover:bg-ivory">
                      <span className="text-crimson">{i + 1}.</span> {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="space-y-5">
              {PRIVACY_SECTIONS.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 rounded-[2rem] bg-ivory p-7 shadow-sm sm:p-8">
                  <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-noir">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson/15 text-base text-crimson">{i + 1}</span>
                    {s.title}
                  </h2>
                  {s.body.map((p) => (
                    <p key={p} className="mt-4 leading-relaxed text-mauve">{p}</p>
                  ))}
                </section>
              ))}

              <section className="flex flex-col items-start gap-4 rounded-[2rem] bg-wine p-8 text-ivory sm:flex-row sm:items-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sienna">
                  <LuMail className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <h2 className="font-display text-xl font-bold">Questions about privacy?</h2>
                  <p className="text-linen">We&apos;re happy to explain anything in this policy.</p>
                </div>
                <a href={`mailto:${SITE.email}`} className="rounded-full bg-ivory px-5 py-3 font-bold text-noir transition hover:-translate-y-0.5">
                  {SITE.email}
                </a>
              </section>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
