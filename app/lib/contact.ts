// Contact form rules, shared by the browser (instant feedback) and the server action (the real check).

export const TOPICS = ["Feedback", "Bug report", "Game idea"] as const;
export type Topic = (typeof TOPICS)[number];

export type ContactFields = { topic: string; name: string; email: string; message: string };
export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: FieldErrors };

export const LIMITS = { name: { min: 2, max: 60 }, message: { min: 10, max: 2000 } };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readContact(data: FormData): ContactFields {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  return { topic: get("topic"), name: get("name"), email: get("email"), message: get("message") };
}

export function validateContact({ topic, name, email, message }: ContactFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!TOPICS.includes(topic as Topic)) errors.topic = "Choose a topic.";

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < LIMITS.name.min) errors.name = `Name must be at least ${LIMITS.name.min} characters.`;
  else if (name.length > LIMITS.name.max) errors.name = `Name must be under ${LIMITS.name.max} characters.`;

  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL.test(email)) errors.email = "Enter a valid email, like you@example.com.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < LIMITS.message.min) errors.message = `Tell us a little more (at least ${LIMITS.message.min} characters).`;
  else if (message.length > LIMITS.message.max) errors.message = `Keep it under ${LIMITS.message.max} characters.`;

  return errors;
}
