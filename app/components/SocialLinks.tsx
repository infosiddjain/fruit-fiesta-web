import type { IconType } from "react-icons";
import { FaFacebookF, FaGooglePlay, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SOCIALS } from "../lib/site";

const SOCIAL_ICONS: Record<(typeof SOCIALS)[number]["id"], IconType> = {
  x: FaXTwitter,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  play: FaGooglePlay,
};

/** Social and developer profile links rendered as accessible icon buttons. */
export function SocialLinks({ light = false }: { light?: boolean }) {
  const itemClass = light
    ? "flex h-10 w-10 items-center justify-center rounded-xl bg-ivory text-wine shadow-sm ring-1 ring-gilt/30 transition hover:-translate-y-0.5 hover:bg-crimson hover:text-ivory"
    : "flex h-9 w-9 items-center justify-center rounded-xl bg-ivory/10 text-blush transition hover:-translate-y-0.5 hover:bg-crimson hover:text-ivory";

  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {SOCIALS.map((s) => {
        const Icon = SOCIAL_ICONS[s.id];
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className={itemClass}
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
