"use client";

import { useSyncExternalStore } from "react";
import { LuArrowRight, LuCheck, LuFlame, LuLightbulb, LuX } from "react-icons/lu";
import { dayNumber, optionsFor, teaserFor } from "../lib/teasers";

const KEY = "fruit-fiesta/teaser";
type Saved = { day: number; pick: string; streak: number };

// Kept in memory too, so the teaser still works where storage is blocked.
let memory: string | null = null;
const listeners = new Set<() => void>();

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
};
const write = (value: Saved) => {
  memory = JSON.stringify(value);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  listeners.forEach((l) => l());
};
const parse = (raw: string | null): Saved | null => {
  try {
    const v = raw ? JSON.parse(raw) : null;
    return v && typeof v.day === "number" && typeof v.pick === "string" && typeof v.streak === "number" ? v : null;
  } catch {
    return null;
  }
};

/** Re-renders on an answer, a change in another tab, and when the day rolls over. */
const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  const timer = setInterval(onChange, 30_000);
  window.addEventListener("storage", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    listeners.delete(onChange);
    clearInterval(timer);
    window.removeEventListener("storage", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
};

export function DailyTeaser() {
  // The server does not know the visitor's date, so it renders a placeholder.
  const day = useSyncExternalStore(subscribe, () => dayNumber(), () => null);
  const saved = parse(useSyncExternalStore(subscribe, read, () => null));

  if (day === null) return <div className="min-h-[30rem] rounded-[2rem] bg-ivory shadow-sm" aria-hidden />;

  const teaser = teaserFor(day);
  const done = saved?.day === day ? saved : null;
  const streak = saved && saved.day >= day - 1 ? saved.streak : 0;
  const right = done?.pick === teaser.a;
  const answer = (pick: string) => {
    if (!done) write({ day, pick, streak: streak + 1 });
  };

  return (
    <div className="rounded-[2rem] bg-ivory p-5 shadow-[0_30px_60px_-30px_rgba(46,19,22,0.35)] sm:p-8">
      <div className="flex items-center justify-between gap-3 text-sm font-bold">
        <span className="inline-flex items-center gap-2 text-crimson">
          <LuLightbulb className="h-5 w-5" /> Today&apos;s teaser
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-sienna">
          <LuFlame className="h-4 w-4" /> {streak} day streak
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-noir">{teaser.q}</h3>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {optionsFor(day).map((option) => {
          const isAnswer = done && option === teaser.a;
          const isWrong = done && option === done.pick && !right;
          return (
            <button
              key={option}
              type="button"
              disabled={!!done}
              onClick={() => answer(option)}
              className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl px-5 py-3 text-left font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson ${
                isAnswer ? "bg-burgundy text-ivory" : isWrong ? "bg-sienna text-ivory" : `bg-cream text-wine ${done ? "" : "hover:-translate-y-0.5 hover:shadow-md"}`
              }`}
            >
              {option}
              {isAnswer ? <LuCheck className="h-5 w-5 shrink-0" aria-label="Right answer" /> : null}
              {isWrong ? <LuX className="h-5 w-5 shrink-0" aria-label="Your answer" /> : null}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {done ? (
          <div className="mt-6 animate-pop rounded-2xl bg-cream p-5">
            <p className="font-display text-lg font-bold text-noir">{right ? "Correct!" : "Not quite"}</p>
            <p className="mt-1 leading-relaxed text-wine">{teaser.why}</p>
            <p className="mt-3 text-sm font-semibold text-mauve">A new teaser arrives at midnight.</p>
            <a href="#download" className="mt-3 inline-flex items-center gap-2 font-bold text-crimson transition hover:gap-3">
              Get five more every day in the app <LuArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
