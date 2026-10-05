"use client";

import { useRef, useState, useTransition } from "react";
import { LuBug, LuLightbulb, LuLoaderCircle, LuMessageSquare, LuSend } from "react-icons/lu";
import { sendContact } from "../actions/contact";
import { LIMITS, readContact, TOPICS, validateContact, type ContactFields, type FieldErrors } from "../lib/contact";
import { useToast } from "./Toast";

const TOPIC_ICONS = { Feedback: LuMessageSquare, "Bug report": LuBug, "Game idea": LuLightbulb };

export function ContactForm() {
  const notify = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFields, boolean>>>({});
  const [messageLength, setMessageLength] = useState(0);
  const [pending, startTransition] = useTransition();

  // Re-validate a field as the visitor edits it, but only once they've left it (or tried to submit).
  const revalidate = (name: keyof ContactFields, el: HTMLFormElement | null, force = false) => {
    if (!el || (!force && !touched[name])) return;
    const next = validateContact(readContact(new FormData(el)));
    setErrors((e) => ({ ...e, [name]: next[name] }));
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = validateContact(readContact(data));
    setTouched({ name: true, email: true, message: true });
    setErrors(found);
    if (Object.keys(found).length) {
      notify("error", "Please check the form", Object.values(found)[0]);
      const first = Object.keys(found)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    startTransition(async () => {
      const res = await sendContact(data).catch(() => ({ ok: false as const, message: "Something went wrong. Please try again." }));
      if (res.ok) {
        notify("success", "Message sent", res.message);
        form.current?.reset();
        setTopic(TOPICS[0]);
        setErrors({});
        setTouched({});
        setMessageLength(0);
      } else {
        setErrors("errors" in res && res.errors ? res.errors : {});
        notify("error", "Message not sent", res.message);
      }
    });
  };

  const field = (invalid?: string) =>
    `w-full rounded-2xl border bg-ivory px-4 py-3.5 text-noir placeholder:text-linen outline-none transition focus:ring-4 disabled:opacity-60 ${
      invalid ? "border-sienna focus:border-sienna focus:ring-sienna/20" : "border-linen/40 focus:border-crimson focus:ring-crimson/20"
    }`;

  const props = (name: keyof ContactFields) => ({
    name,
    disabled: pending,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setTouched((t) => ({ ...t, [name]: true }));
      revalidate(name, e.currentTarget.form, true);
    },
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => revalidate(name, e.currentTarget.form),
  });

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="space-y-4 rounded-[2rem] bg-ivory p-6 shadow-[0_30px_60px_-30px_rgba(46,19,22,0.3)] ring-1 ring-gilt/30 sm:p-8"
    >
      <fieldset disabled={pending}>
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-mauve">Topic</legend>
        <input type="hidden" name="topic" value={topic} />
        <div className="grid grid-cols-3 gap-2">
          {TOPICS.map((id) => {
            const Icon = TOPIC_ICONS[id];
            return (
              <button
                type="button"
                key={id}
                onClick={() => setTopic(id)}
                aria-pressed={topic === id}
                className={`flex flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-xs font-bold transition sm:text-sm ${
                  topic === id ? "bg-crimson text-ivory shadow-md" : "bg-cream text-wine hover:bg-blush/40"
                }`}
              >
                <Icon className="h-5 w-5" /> {id}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <input {...props("name")} maxLength={LIMITS.name.max} className={field(errors.name)} placeholder="Your name" autoComplete="name" />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input {...props("email")} type="email" inputMode="email" className={field(errors.email)} placeholder="you@example.com" autoComplete="email" />
        </Field>
      </div>

      <Field
        label="Message"
        name="message"
        error={errors.message}
        hint={`${messageLength}/${LIMITS.message.max}`}
      >
        <textarea
          {...props("message")}
          onChange={(e) => {
            setMessageLength(e.currentTarget.value.length);
            revalidate("message", e.currentTarget.form);
          }}
          maxLength={LIMITS.message.max}
          rows={5}
          className={`${field(errors.message)} resize-none`}
          placeholder="Tell us what's on your mind..."
        />
      </Field>

      {/* Spam trap: hidden from people, bots fill it in. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-6 py-4 font-bold text-ivory shadow-lg shadow-crimson/30 transition enabled:hover:-translate-y-0.5 enabled:hover:shadow-xl disabled:cursor-wait disabled:opacity-80"
      >
        {pending ? (
          <>
            Sending <LuLoaderCircle className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Send message <LuSend className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-mauve">We usually reply within 2 business days.</p>
    </form>
  );
}

function Field({ label, name, error, hint, children }: { label: string; name: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between text-xs font-bold uppercase tracking-wider text-mauve">
        {label}
        {hint ? <span className="font-semibold normal-case tracking-normal text-mauve/80">{hint}</span> : null}
      </span>
      {children}
      {error ? (
        <span id={`${name}-error`} className="mt-1.5 block text-sm font-medium text-sienna">
          {error}
        </span>
      ) : null}
    </label>
  );
}
