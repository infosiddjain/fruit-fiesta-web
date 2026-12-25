"use client";

import { useEffect, useState } from "react";
import { LuArrowLeftRight, LuLeaf, LuRotateCcw, LuStar, LuTimer, LuTrophy } from "react-icons/lu";
import { C, FRUITS, type Fruit } from "../lib/site";

type Card = { key: string; fruit: Fruit };
const PAIRS = 6;

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Small seeded PRNG so the first deck is identical on server and client. */
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function newDeck(rand: () => number = Math.random): Card[] {
  const chosen = shuffle(FRUITS, rand).slice(0, PAIRS);
  return shuffle(
    [...chosen, ...chosen].map((fruit, i) => ({ key: `${fruit.name}-${i}`, fruit })),
    rand,
  );
}

/** A playable browser version of the app's Memory Match game. */
export function MemoryDemo() {
  const [deck, setDeck] = useState<Card[]>(() => newDeck(seeded(2026)));
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const won = matched.length === PAIRS;

  const reset = () => {
    setDeck(newDeck());
    setOpen([]);
    setMatched([]);
    setMoves(0);
    setSecs(0);
    setRunning(false);
  };

  useEffect(() => {
    if (!running || won) return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running, won]);

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || matched.includes(deck[i].fruit.name)) return;
    setRunning(true);
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    const [a, b] = next;
    if (deck[a].fruit.name === deck[b].fruit.name) {
      setTimeout(() => {
        setMatched((m) => [...m, deck[a].fruit.name]);
        setOpen([]);
      }, 350);
    } else {
      setTimeout(() => setOpen([]), 800);
    }
  };

  const score = Math.max(100, 1200 - moves * 25 - secs * 4);
  const stars = moves <= 9 ? 3 : moves <= 13 ? 2 : 1;
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <div className="relative rounded-[2rem] bg-ivory p-4 shadow-[0_30px_60px_-30px_rgba(46,19,22,0.35)] sm:p-6">
      <div className="mb-4 grid grid-cols-3 gap-2 sm:gap-3">
        <Stat icon={<LuArrowLeftRight />} label="Moves" value={moves} color="text-crimson bg-crimson/15" />
        <Stat icon={<LuTimer />} label="Time" value={time} color="text-burgundy bg-burgundy/15" />
        <Stat icon={<LuTrophy />} label="Pairs" value={`${matched.length}/${PAIRS}`} color="text-sienna bg-sienna/15" />
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {deck.map((card, i) => {
          const isOpen = open.includes(i) || matched.includes(card.fruit.name);
          const isMatched = matched.includes(card.fruit.name);
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => flip(i)}
              aria-label={isOpen ? card.fruit.name : "Hidden card"}
              className="flip-scene aspect-[4/5] w-full rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span className={`flip-card relative block h-full w-full ${isOpen ? "is-open" : ""}`}>
                <span className="flip-face absolute inset-0 flex items-center justify-center rounded-2xl bg-crimson p-1.5 shadow-sm transition hover:brightness-105">
                  <span className="flex h-full w-full items-center justify-center rounded-xl border-2 border-ivory/35">
                    <LuLeaf className="h-6 w-6 text-ivory/90 sm:h-7 sm:w-7" />
                  </span>
                </span>
                <span
                  className="flip-face flip-front absolute inset-0 flex items-center justify-center rounded-2xl border-[3px] bg-ivory shadow-sm"
                  style={{ borderColor: isMatched ? card.fruit.color : C.cream }}
                >
                  <span className="flex h-3/5 w-3/5 items-center justify-center rounded-full" style={{ background: `${card.fruit.color}22` }}>
                    <card.fruit.Icon className="h-3/4 w-3/4" style={{ color: card.fruit.color }} />
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {won ? (
        <div className="absolute inset-0 flex animate-pop flex-col items-center justify-center gap-3 rounded-[2rem] bg-ivory/95 p-6 text-center backdrop-blur-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-crimson text-ivory">
            <LuTrophy className="h-10 w-10" />
          </div>
          <p className="font-display text-3xl font-bold text-noir">{["Nice try!", "Juicy work!", "Fruit-tastic!"][stars - 1]}</p>
          <div className="flex gap-1" aria-label={`${stars} of 3 stars`}>
            {[0, 1, 2].map((i) => (
              <LuStar key={i} className={`h-8 w-8 ${i < stars ? "fill-sienna text-sienna" : "text-mauve/50"}`} />
            ))}
          </div>
          <p className="font-display text-5xl font-bold text-noir">{score}</p>
          <p className="text-sm text-mauve">
            {moves} moves in {time}. The app has seven more games waiting.
          </p>
          <button type="button" onClick={reset} className="mt-2 inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 font-bold text-ivory transition hover:-translate-y-0.5">
            <LuRotateCcw className="h-4 w-4" /> Play again
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Stat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string | number; color: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-cream px-2.5 py-2 sm:px-3">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${color}`}>{icon}</span>
      <span className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-mauve">{label}</span>
        <span className="block font-display text-lg font-bold leading-tight text-noir">{value}</span>
      </span>
    </div>
  );
}
