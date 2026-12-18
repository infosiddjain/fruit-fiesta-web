import Link from "next/link";
import { LuMail } from "react-icons/lu";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { SITE } from "../lib/site";

export function Footer() {
  return (
    <footer className="bg-noir text-linen">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo size={40} light />
          <p className="max-w-sm text-sm leading-relaxed">
            Bite-sized fruit games for sharp minds and happy breaks. No ads, no accounts, no tracking.
          </p>
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blush hover:text-ivory">
            <LuMail className="h-4 w-4" /> {SITE.email}
          </a>
          <div className="pt-1">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-ivory">Follow us</p>
            <SocialLinks />
          </div>
        </div>
        <FooterCol title="Explore" links={[["/#games", "Games"], ["/#play", "Play in browser"], ["/#features", "Features"], ["/#download", "Download"]]} />
        <FooterCol
          title="Company"
          links={[
            ["/#about", "About"],
            ["/contact", "Contact"],
            ["/privacy", "Privacy policy"],
            [SITE.developerPlayStore, "More apps"],
          ]}
        />
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href={SITE.developerPlayStore}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gilt underline-offset-4 hover:underline"
            >
              {SITE.developer}
            </a>
          </p>
          <Link href="/privacy" className="hover:text-ivory">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-ivory">{title}</p>
      <ul className="space-y-2.5 text-sm">
        {links.map(([href, label]) => (
          <li key={href}>
            {href.startsWith("http") ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="transition hover:text-ivory">
                {label}
              </a>
            ) : !href.startsWith("/#") ? (
              <Link href={href} className="transition hover:text-ivory">{label}</Link>
            ) : (
              <a href={href} className="transition hover:text-ivory">{label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
