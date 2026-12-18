import { FaGooglePlay } from "react-icons/fa6";
import { SITE } from "../lib/site";

export function StoreButtons({ light = false }: { light?: boolean }) {
  const base = `group inline-flex items-center gap-3 rounded-2xl px-5 py-3 transition hover:-translate-y-0.5 ${
    light ? "bg-ivory text-noir hover:shadow-xl" : "bg-noir text-ivory hover:bg-wine hover:shadow-xl"
  }`;
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={SITE.playStore}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        aria-label="Get it on Google Play"
      >
        <FaGooglePlay className="h-6 w-6" />
        <span className="text-left leading-tight">
          <span className="block text-[11px] opacity-70">Get it on</span>
          <span className="block text-base font-bold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
