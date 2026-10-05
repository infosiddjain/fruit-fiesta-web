"use client";

import { useState } from "react";
import { LuBug, LuLightbulb, LuMessageSquare, LuSend } from "react-icons/lu";
import { SITE } from "../lib/site";

const TOPICS = [
  { id: "Feedback", Icon: LuMessageSquare },
  { id: "Bug report", Icon: LuBug },
  { id: "Game idea", Icon: LuLightbulb },
];

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0].id);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Fruit Fiesta: ${topic}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "w-full rounded-2xl border border-linen/40 bg-ivory px-4 py-3.5 text-noir placeholder:text-linen outline-none transition focus:border-crimson focus:ring-4 focus:ring-crimson/20";

  return (
    <form onSubmit={submit} className="space-y-4 rounded-[2rem] bg-ivory p-6 shadow-[0_30px_60px_-30px_rgba(46,19,22,0.3)] sm:p-8">
      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-mauve">Topic</legend>
        <div className="grid grid-cols-3 gap-2">
          {TOPICS.map(({ id, Icon }) => (
            <button
              type="button"
              key={id}
              onClick={() => setTopic(id)}
              aria-pressed={topic === id}
              className={`flex flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-xs font-bold transition sm:text-sm ${
                topic === id ? "bg-sienna text-ivory shadow-md" : "bg-cream text-wine hover:bg-blush/40"
              }`}
            >
              <Icon className="h-5 w-5" /> {id}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-mauve">Name</span>
          <input name="name" required className={field} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-mauve">Email</span>
          <input name="email" type="email" required className={field} placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-mauve">Message</span>
        <textarea name="message" required minLength={5} rows={5} className={`${field} resize-none`} placeholder="Tell us what's on your mind..." />
      </label>
      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-sienna px-6 py-4 font-bold text-ivory shadow-lg shadow-sienna/30 transition hover:-translate-y-0.5 hover:shadow-xl">
        Send message <LuSend className="h-4 w-4" />
      </button>
      <p className="text-center text-xs text-mauve" aria-live="polite">
        {sent ? "Your email app should open with the message ready to send." : "Opens your email app. We usually reply within 2 business days."}
      </p>
    </form>
  );
}
