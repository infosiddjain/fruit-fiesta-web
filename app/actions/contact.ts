"use server";

import { readContact, validateContact, type ContactFields, type ContactResult } from "../lib/contact";

const ENDPOINT = "https://hub-form.vercel.app/api/f/NzKNbvpaD3l-";

type HubResponse = { ok: true } | { ok: false; code?: string; error?: string; field?: string };

export async function sendContact(formData: FormData): Promise<ContactResult> {
  // Spam trap: real visitors never see this field, bots tend to fill it. Pretend success.
  if (String(formData.get("_gotcha") ?? "")) return { ok: true, message: "Thanks! Your message is on its way." };

  const fields = readContact(formData);
  const errors = validateContact(fields);
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors };

  const key = process.env.HUB_KEY;
  if (!key) {
    console.error("sendContact: HUB_KEY is not set");
    return { ok: false, message: "Our contact form is temporarily unavailable. Please email us instead." };
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ ...fields, source: "website" }),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as HubResponse | null;

    if (data?.ok) return { ok: true, message: "Thanks! Your message is on its way. We'll reply within 2 business days." };

    const error = (data && !data.ok && data.error) || "We couldn't send your message. Please try again.";
    const field = data && !data.ok ? data.field : undefined;
    return {
      ok: false,
      message: error,
      errors: field && field in fields ? { [field as keyof ContactFields]: error } : undefined,
    };
  } catch (err) {
    console.error("sendContact: request failed", err);
    return { ok: false, message: "Network error. Check your connection and try again." };
  }
}
