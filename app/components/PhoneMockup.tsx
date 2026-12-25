import { LuArrowRight, LuCalendarCheck, LuCheck, LuCrown, LuFlame, LuGamepad2, LuHouse, LuLayoutGrid, LuStar, LuTrophy, LuUser } from "react-icons/lu";
import { C, GAMES } from "../lib/site";

/** A static replica of the app's home dashboard, drawn in HTML. */
export function PhoneMockup() {
  const [riddles, logic] = GAMES;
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

        <div className="mt-4 rounded-3xl bg-crimson p-4 text-ivory">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-blush">Daily challenge</p>
              <p className="font-display text-lg font-bold">Five fresh puzzles</p>
              <p className="text-[11px]">Keep your 6 day streak going.</p>
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ivory text-crimson">
              <LuCalendarCheck className="h-6 w-6" />
            </span>
          </div>
          <div className="mt-3 flex justify-between">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i} className="flex flex-col items-center gap-1 text-[9px] font-semibold">
                <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${i < 6 ? "border-ivory bg-ivory text-crimson" : "border-ivory"}`}>
                  {i < 6 ? <LuCheck className="h-3.5 w-3.5" /> : null}
                </span>
                {d}
              </span>
            ))}
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-ivory py-2 text-xs font-bold text-crimson">
            Play now <LuArrowRight className="h-3.5 w-3.5" />
          </p>
        </div>

        <div className="mt-3 rounded-3xl bg-ivory p-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sienna/15 text-sienna">
              <LuCrown className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] text-mauve">Level 4</p>
              <p className="font-display text-sm font-bold text-noir">Fresh Picker</p>
            </div>
          </div>
          <div className="mt-2.5 h-1.5 rounded-full bg-crimson/20">
            <div className="h-1.5 w-[68%] rounded-full bg-crimson" />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { Icon: LuGamepad2, v: 42, l: "Games", c: C.burgundy },
            { Icon: LuStar, v: 14, l: "Stars", c: C.umber },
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

        <p className="mt-4 font-display text-sm font-bold text-noir">All games</p>
        <div className="mt-2 flex gap-2">
          {[riddles, logic].map((g) => (
            <div key={g.title} className="flex flex-1 items-center gap-2 rounded-2xl p-2 text-ivory" style={{ background: g.color }}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ivory" style={{ color: g.color }}>
                <g.Icon className="h-4 w-4" />
              </span>
              <p className="font-display text-[11px] font-bold leading-tight">{g.title}</p>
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
