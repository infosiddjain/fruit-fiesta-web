import { LuArrowRight, LuCrown, LuFlame, LuGamepad2, LuHouse, LuLayoutGrid, LuStar, LuTrophy, LuUser, LuZap } from "react-icons/lu";
import { C, GAMES } from "../lib/site";

/** A static replica of the app's home dashboard, drawn in HTML. */
export function PhoneMockup() {
  const [memory, , fruitCatch, pop] = GAMES;
  return (
    <div className="relative mx-auto w-[290px] rounded-[3rem] bg-noir p-3 shadow-[0_50px_90px_-30px_rgba(46,19,22,0.55)] sm:w-[320px]">
      <div className="absolute left-1/2 top-5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-noir" />
      <div className="relative h-[590px] overflow-hidden rounded-[2.4rem] bg-cream px-4 pt-12 sm:h-[640px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] text-mauve">Good morning,</p>
            <p className="font-display text-xl font-bold text-noir">Maya</p>
          </div>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-wine font-display font-bold text-ivory">
            M
            <span className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cream bg-sienna text-[9px] font-black">4</span>
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-3xl bg-crimson p-4 text-ivory">
          <span className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-blush/45" />
          <span className="absolute -bottom-6 -left-4 h-14 w-14 rounded-full bg-sienna/35" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold opacity-80">Level 4</p>
              <p className="font-display text-xl font-bold">Fresh Picker</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ivory text-crimson">
              <LuCrown className="h-5 w-5" />
            </span>
          </div>
          <div className="relative mt-3 h-2 rounded-full bg-ivory/25">
            <div className="h-2 w-[68%] rounded-full bg-ivory" />
          </div>
          <p className="relative mt-2 text-[10px] font-semibold opacity-90">340 / 500 XP to level 5</p>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { Icon: LuGamepad2, v: 42, l: "Games", c: C.burgundy },
            { Icon: LuStar, v: 14, l: "Stars", c: C.sand },
            { Icon: LuFlame, v: 6, l: "Streak", c: C.sienna },
          ].map(({ Icon, v, l, c }) => (
            <div key={l} className="rounded-2xl bg-ivory p-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: `${c}22`, color: c }}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="mt-1 font-display text-lg font-bold leading-none text-noir">{v}</p>
              <p className="text-[10px] font-semibold text-mauve">{l}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 font-display text-sm font-bold text-noir">Today&apos;s pick</p>
        <div className="relative mt-2 flex items-center overflow-hidden rounded-3xl bg-sienna p-4 text-ivory">
          <span className="absolute -bottom-12 -right-8 h-28 w-28 rounded-full bg-ivory/15" />
          <div className="relative flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-ivory px-2 py-0.5 text-[8px] font-black tracking-wider text-sienna">
              <LuZap className="h-2.5 w-2.5" /> DAILY CHALLENGE
            </span>
            <p className="mt-1 font-display text-lg font-bold">{fruitCatch.title}</p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-1 text-[10px] font-bold text-sienna">
              Play now <LuArrowRight className="h-3 w-3" />
            </span>
          </div>
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-ivory/20">
            <fruitCatch.Icon className="h-8 w-8" />
          </span>
        </div>

        <p className="mt-4 font-display text-sm font-bold text-noir">All games</p>
        <div className="mt-2 flex gap-2">
          {[memory, pop].map((g) => (
            <div key={g.title} className="relative h-28 flex-1 overflow-hidden rounded-3xl p-3 text-ivory" style={{ background: g.color }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory" style={{ color: g.color }}>
                <g.Icon className="h-5 w-5" />
              </span>
              <p className="absolute bottom-3 left-3 font-display text-sm font-bold">{g.title}</p>
            </div>
          ))}
        </div>

        <div className="absolute inset-x-3 bottom-4 flex items-center justify-between rounded-full bg-ivory p-1.5 shadow-lg">
          <span className="flex items-center gap-1.5 rounded-full bg-wine px-3 py-2 text-[11px] font-bold text-ivory">
            <LuHouse className="h-4 w-4" /> Home
          </span>
          <LuLayoutGrid className="mx-3 h-4 w-4 text-mauve" />
          <LuTrophy className="mx-3 h-4 w-4 text-mauve" />
          <LuUser className="mx-3 h-4 w-4 text-mauve" />
        </div>
      </div>
    </div>
  );
}
