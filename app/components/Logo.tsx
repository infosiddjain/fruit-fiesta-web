/* eslint-disable @next/next/no-img-element -- static SVG brand mark; nothing to optimize */

/** Brand emblem: cream apple with a gilded leaf on a burgundy badge (public/logo.svg). */
export function LogoMark({ size = 44 }: { size?: number }) {
  return <img src="/logo.svg" alt="" width={size} height={size} className="shrink-0 drop-shadow-[0_6px_14px_rgba(46,19,22,0.25)]" />;
}

export function Logo({ size = 40, light = false }: { size?: number; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark size={size} />
      <span className={`font-display text-2xl font-semibold tracking-tight ${light ? "text-cream" : "text-noir"}`}>
        Fruit <span className={`italic ${light ? "text-gilt" : "text-crimson"}`}>Fiesta</span>
      </span>
    </span>
  );
}
