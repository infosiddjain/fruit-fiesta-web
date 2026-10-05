import { FaApple, FaGooglePlay } from "react-icons/fa";
import { SITE } from "../lib/site";

export function StoreButtons({ light = false }: { light?: boolean }) {
  const base = `group inline-flex items-center gap-3 rounded-2xl px-5 py-3 transition hover:-translate-y-0.5 ${
    light ? "bg-ivory text-noir hover:shadow-xl" : "bg-noir text-ivory hover:bg-wine hover:shadow-xl"
  }`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={SITE.appStore} className={base} aria-label="Download on the App Store">
        <FaApple className="h-7 w-7" />
        <span className="text-left leading-tight">
          <span className="block text-[11px] opacity-70">Download on the</span>
          <span className="block text-base font-bold">App Store</span>
        </span>
      </a>
      <a href={SITE.playStore} className={base} aria-label="Get it on Google Play">
        <FaGooglePlay className="h-6 w-6" />
        <span className="text-left leading-tight">
          <span className="block text-[11px] opacity-70">Get it on</span>
          <span className="block text-base font-bold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
