import {
  LuArrowRight, LuBadgeCheck, LuCalendarCheck, LuClock, LuEyeOff, LuHeart, LuSmartphone,
  LuSparkles, LuStar, LuTrophy, LuVibrate, LuWifiOff,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { DailyTeaser } from "./components/DailyTeaser";
import { Footer } from "./components/Footer";
import { LogoMark } from "./components/Logo";
import { MemoryDemo } from "./components/MemoryDemo";
import { Navbar } from "./components/Navbar";
import { PhoneMockup } from "./components/PhoneMockup";
import { StoreButtons } from "./components/StoreButtons";
import { C, CATEGORIES, FRUITS, GAMES, SITE } from "./lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "en" },
    {
      "@type": "MobileApplication",
      name: SITE.name,
      url: SITE.url,
      image: `${SITE.url}/icon-512.png`,
      description: "Eight quick brain games with a new daily challenge: riddles, logic, memory and trivia. Offline, no ads, no tracking.",
      operatingSystem: "Android",
      applicationCategory: "GameApplication",
      author: { "@type": "Person", name: SITE.developer },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "ItemList",
      name: "Fruit Fiesta games",
      itemListElement: GAMES.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, description: g.tagline })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main className="flex-1 overflow-x-hidden">
        <Hero />
        <FruitStrip />
        <Daily />
        <Categories />
        <Games />
        <PlayNow />
        <Features />
        <About />
        <Download />
      </main>
      <Footer />
    </>
  );
}

function SectionHead({ eyebrow, title, body, color = C.crimson }: { eyebrow: string; title: React.ReactNode; body?: string; color?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-sm ring-1 ring-gilt/50" style={{ color }}>
        <LuSparkles className="h-3.5 w-3.5" /> {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-noir sm:text-5xl">{title}</h2>
      {body ? <p className="mt-4 text-lg leading-relaxed text-mauve">{body}</p> : null}
    </div>
  );
}

function Hero() {
  const floaters = [
    { f: FRUITS[0], cls: "max-sm:hidden top-44 -left-12", r: "-8deg", d: "0s" },
    { f: FRUITS[2], cls: "-right-6 -top-6 sm:-right-4 sm:top-4", r: "10deg", d: "1.2s" },
    { f: FRUITS[5], cls: "max-sm:hidden bottom-24 -left-10", r: "6deg", d: "0.6s" },
    { f: FRUITS[7], cls: "-right-5 -bottom-5 sm:-right-8 sm:bottom-10", r: "-12deg", d: "1.8s" },
  ];
  return (
    <section className="relative px-6 pb-16 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-blush/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[420px] w-[420px] rounded-full bg-sand/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center lg:text-left">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-ivory py-1.5 pl-1.5 pr-4 text-sm font-semibold text-wine shadow-sm">
            <span className="rounded-full bg-sienna px-2.5 py-0.5 text-xs font-bold text-ivory">New</span>
            A fresh challenge every day
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-noir sm:text-6xl lg:text-7xl">
            Give your brain a little <span className="relative whitespace-nowrap italic text-crimson">juice<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 12" fill="none" aria-hidden><path d="M2 9c30-7 86-9 116-3" stroke="#a0522d" strokeWidth="4" strokeLinecap="round" /></svg></span> every day.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mauve lg:mx-0">
            Riddles, logic, memory and trivia with an orchard twist. Solve five new puzzles a day, keep your streak and play eight quick games, even offline.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <StoreButtons />
          </div>
          <a href="#today" className="mt-5 inline-flex items-center gap-2 font-semibold text-crimson transition hover:gap-3">
            Or try today&apos;s teaser right here <LuArrowRight className="h-4 w-4" />
          </a>
          <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 lg:mx-0">
            {[
              [String(GAMES.length), "games"],
              ["5", "daily puzzles"],
              ["100%", "offline"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-ivory/70 p-3 text-center shadow-sm backdrop-blur">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-bold text-noir">{v}</dd>
                <dd className="text-xs font-semibold text-mauve">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto">
          <div className="absolute inset-8 rounded-full bg-crimson/25 blur-2xl" />
          <PhoneMockup />
          {floaters.map(({ f, cls, r, d }) => (
            <span
              key={f.name}
              className={`absolute ${cls} flex h-16 w-16 animate-float items-center justify-center rounded-3xl bg-ivory shadow-xl`}
              style={{ ["--r" as string]: r, animationDelay: d }}
              aria-hidden
            >
              <f.Icon className="h-9 w-9" style={{ color: f.color }} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function FruitStrip() {
  const row = [...FRUITS, ...FRUITS];
  return (
    <div className="relative -rotate-1 border-y border-gilt/40 bg-noir py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10">
        {row.map((f, i) => (
          <span key={i} className="flex items-center gap-3 font-display text-lg font-semibold text-cream/90">
            <f.Icon className="h-7 w-7" style={{ color: i % 2 ? C.gilt : C.sand }} />
            {f.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Daily() {
  return (
    <section id="today" className="px-6 pt-24">
      <div className="mx-auto max-w-3xl">
        <SectionHead eyebrow="Every day" title="One teaser a day, right here" body="Answer today's question and come back tomorrow for the next. Your streak is saved in this browser." />
        <DailyTeaser />
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="Categories" title="Pick your flavor of fun" body="Every game lives in one of three categories, so you always know what kind of challenge you're in for." />
        <div className="grid gap-6 md:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const games = GAMES.filter((g) => g.category === cat.id);
            return (
              <article key={cat.id} className="group relative overflow-hidden rounded-[2rem] bg-ivory p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-15 transition group-hover:scale-125" style={{ background: cat.color }} />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl text-ivory" style={{ background: cat.color }}>
                  <cat.Icon className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 font-display text-2xl font-bold text-noir">{cat.title}</h3>
                <p className="relative mt-2 leading-relaxed text-mauve">{cat.blurb}</p>
                <ul className="relative mt-6 space-y-2">
                  {games.map((g) => (
                    <li key={g.title} className="flex items-center gap-3 rounded-2xl bg-cream px-3 py-2.5">
                      <g.Icon className="h-5 w-5" style={{ color: g.color }} />
                      <span className="font-semibold text-wine">{g.title}</span>
                      <span className="ml-auto text-xs font-semibold text-mauve">{g.difficulty}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Games() {
  return (
    <section id="games" className="bg-ivory px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="The game library" title="Eight games for a sharper mind." body="Each one takes seconds to learn and a few minutes to play, with stars and personal bests to chase." color={C.sienna} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GAMES.map((g) => {
            const cat = CATEGORIES.find((c) => c.id === g.category)!;
            return (
              <article key={g.title} className="group relative overflow-hidden rounded-[2rem] bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:bg-ivory hover:shadow-[0_30px_60px_-30px_rgba(46,19,22,0.35)]">
                <div className="flex items-start justify-between">
                  <span className="flex h-16 w-16 items-center justify-center rounded-3xl transition group-hover:scale-110 group-hover:rotate-[-6deg]" style={{ background: g.color }}>
                    <g.Icon className="h-8 w-8 text-ivory" />
                  </span>
                  <span className="rounded-full bg-ivory px-3 py-1 text-xs font-bold" style={{ color: cat.color }}>
                    {cat.title}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-noir">{g.title}</h3>
                <p className="mt-2 leading-relaxed text-mauve">{g.tagline}</p>
                <div className="mt-5 flex items-center gap-4 text-sm font-semibold text-wine">
                  <span className="inline-flex items-center gap-1.5"><LuClock className="h-4 w-4 text-mauve" /> ~{g.minutes} min</span>
                  <span className="inline-flex items-center gap-1.5"><LuStar className="h-4 w-4 text-sienna" /> {g.difficulty}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PlayNow() {
  return (
    <section id="play" className="relative overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="text-center lg:text-left">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-crimson shadow-sm">
            <LuSparkles className="h-3.5 w-3.5" /> Play now
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-noir sm:text-5xl">Try Memory Match right here.</h2>
          <p className="mt-4 text-lg leading-relaxed text-mauve">
            Flip two cards at a time and find all six fruit pairs. Finish in nine moves or fewer for three stars. No download needed.
          </p>
          <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left lg:mx-0">
            {["Tap a card to flip it", "Find its matching fruit", "Fewer moves, more stars"].map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-crimson/15 font-display font-bold text-crimson">{i + 1}</span>
                <span className="font-semibold text-wine">{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-lg">
          <MemoryDemo />
        </div>
      </div>
    </section>
  );
}

const FEATURES: { Icon: IconType; title: string; body: string; color: string }[] = [
  { Icon: LuTrophy, title: "Stars and trophies", body: "Earn up to three stars per game and unlock eight achievements.", color: C.umber },
  { Icon: LuCalendarCheck, title: "Daily challenge", body: "Five new puzzles every day, the same for every player. Finish them to keep your streak.", color: C.sienna },
  { Icon: LuBadgeCheck, title: "Levels and XP", body: "Every round earns XP. Grow from Seedling to Fruit Master.", color: C.crimson },
  { Icon: LuWifiOff, title: "Plays offline", body: "No internet, no account, no waiting. Just open and play.", color: C.burgundy },
  { Icon: LuVibrate, title: "Satisfying feedback", body: "Gentle haptics, springy animations and happy celebrations.", color: C.umber },
  { Icon: LuEyeOff, title: "Private by design", body: "No ads or trackers. Your progress stays on your device.", color: C.mauve },
];

function Features() {
  return (
    <section id="features" className="bg-ivory px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="Why players love it" title="Small games, big smiles" body="Everything is tuned to feel good: clear goals, quick rounds and a reward at the end of every one." color={C.burgundy} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-[2rem] border border-cream p-7 transition hover:border-transparent hover:shadow-xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${f.color}1f`, color: f.color }}>
                <f.Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-noir">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-mauve">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-6 rounded-[2.5rem] bg-cream p-8 sm:p-12 md:grid-cols-3">
          {[
            { n: "01", t: "Open the app", b: "A quick splash, a friendly tour and you pick your player name." },
            { n: "02", t: "Choose a game", b: "Browse by category or start with today's challenge." },
            { n: "03", t: "Beat your best", b: "Collect stars and XP, then come back tomorrow. An optional reminder helps." },
          ].map((s) => (
            <div key={s.n}>
              <p className="font-display text-5xl font-bold italic text-sienna">{s.n}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-noir">{s.t}</h3>
              <p className="mt-1 leading-relaxed text-mauve">{s.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-0 rounded-[3rem] bg-linear-to-br from-crimson via-burgundy to-wine ring-1 ring-gilt/40" />
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-gilt/60" />
          <div className="absolute inset-0 grid grid-cols-3 gap-4 p-10">
            {FRUITS.slice(0, 9).map((f, i) => (
              <span
                key={f.name}
                className={`flex items-center justify-center rounded-3xl ${i === 4 ? "bg-transparent" : "bg-ivory"} shadow-lg`}
              >
                {i === 4 ? <LogoMark size={72} /> : <f.Icon className="h-10 w-10" style={{ color: f.color }} />}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-umber shadow-sm">
            <LuHeart className="h-3.5 w-3.5" /> About us
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-noir sm:text-5xl">Made for happy little breaks.</h2>
          <p className="mt-5 text-lg leading-relaxed text-mauve">
            We started Fruit Fiesta with a simple idea: a game you can open while the kettle boils and close with a smile. No pressure to pay, no endless notifications, nothing watching what you do.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-mauve">
            Every screen uses a calm, warm palette and every round ends with something to celebrate, whether it&apos;s a new high score or just one more star.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { Icon: LuSmartphone, t: "Made for Android", c: C.crimson },
              { Icon: LuHeart, t: "All ages welcome", c: C.sienna },
            ].map(({ Icon, t, c }) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl bg-ivory p-4 shadow-sm">
                <Icon className="h-6 w-6" style={{ color: c }} />
                <span className="font-semibold text-wine">{t}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm font-medium text-mauve">
            Developed by{" "}
            <a
              href={SITE.developerPlayStore}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-crimson underline-offset-4 hover:underline"
            >
              {SITE.developer}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Download() {
  return (
    <section id="download" className="px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-linear-to-br from-crimson via-burgundy to-noir px-8 py-16 ring-1 ring-gilt/40 text-center sm:px-16">
        <span className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gilt/10" />
        <span className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-sienna/30" />
        <div className="relative">
          <div className="mx-auto mb-6 flex w-fit gap-3">
            {FRUITS.slice(0, 5).map((f, i) => (
              <span key={f.name} className="flex h-12 w-12 animate-float-slow items-center justify-center rounded-2xl bg-ivory shadow-lg" style={{ animationDelay: `${i * 0.3}s` }}>
                <f.Icon className="h-7 w-7" style={{ color: f.color }} />
              </span>
            ))}
          </div>
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-tight text-cream sm:text-5xl">Ready for today&apos;s challenge?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-cream/85">Download Fruit Fiesta free and start your streak today.</p>
          <div className="mt-8 flex justify-center">
            <StoreButtons light />
          </div>
        </div>
      </div>
    </section>
  );
}
