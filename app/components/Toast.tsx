"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { LuCircleAlert, LuCircleCheck, LuX } from "react-icons/lu";

type Kind = "success" | "error";
type Toast = { id: number; kind: Kind; title: string; body?: string };
type Notify = (kind: Kind, title: string, body?: string) => void;

const ToastContext = createContext<Notify | null>(null);

export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error("useToast must be used inside <ToastProvider>");
  return notify;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const notify = useCallback<Notify>((kind, title, body) => {
    const id = ++nextId.current;
    setToasts((t) => [...t.slice(-2), { id, kind, title, body }]);
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: number) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), toast.kind === "error" ? 6000 : 4500);
    return () => clearTimeout(timer);
  }, [toast.id, toast.kind, onDismiss]);

  const ok = toast.kind === "success";
  const Icon = ok ? LuCircleCheck : LuCircleAlert;
  return (
    <div
      role={ok ? "status" : "alert"}
      className="pointer-events-auto flex w-full max-w-sm animate-pop items-start gap-3 rounded-2xl bg-noir p-4 pr-3 text-cream shadow-[0_20px_50px_-15px_rgba(46,19,22,0.6)] ring-1 ring-gilt/40"
    >
      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${ok ? "bg-burgundy text-gilt" : "bg-sienna text-ivory"}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{toast.title}</p>
        {toast.body ? <p className="mt-0.5 text-sm text-linen">{toast.body}</p> : null}
      </div>
      <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Dismiss" className="rounded-lg p-1 text-linen transition hover:bg-ivory/10 hover:text-cream">
        <LuX className="h-4 w-4" />
      </button>
    </div>
  );
}
