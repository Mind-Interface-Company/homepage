"use client";

import { useRef, useState } from "react";
import { ROLES } from "./roles";

type Status = "idle" | "submitting" | "success" | "error";

const field =
  "mt-2 block w-full rounded-sm border-[1.5px] border-line-strong bg-surface px-4 text-body-l min-h-[56px] focus-visible:outline-offset-2";

export default function EarlyAccessForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const errorRef = useRef<HTMLParagraphElement>(null);

  const fail = (msg: string) => {
    setStatus("error");
    setError(msg);
    requestAnimationFrame(() => errorRef.current?.focus());
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const email = (data.email ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address.");
    if (!data.role) return fail("Choose how you would like to be involved.");

    setStatus("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, email }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        return fail(body?.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch {
      fail("We could not reach the server. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-md bg-raised p-8">
        <h2 className="text-h2">Thank you. You are on the list.</h2>
        <p className="mt-3 text-body-l text-muted">
          We will email you when pilots open, or sooner if we have a question about your
          situation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <fieldset>
        <legend className="font-bold">How would you like to be involved?</legend>
        <div className="mt-3 grid gap-2">
          {ROLES.map((r) => (
            <label
              key={r.value}
              className="flex min-h-[56px] cursor-pointer items-center gap-4 rounded-sm border-[1.5px] border-line px-4
                         has-[:checked]:border-line-strong has-[:checked]:bg-raised"
            >
              <input type="radio" name="role" value={r.value} className="h-5 w-5 accent-[#18191a]" />
              <span className="text-body-l">{r.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block font-bold">
        Email
        <input name="email" type="email" autoComplete="email" required className={field} />
      </label>

      <label className="block font-bold">
        Name <span className="font-normal text-muted">(optional)</span>
        <input name="name" type="text" autoComplete="name" maxLength={120} className={field} />
      </label>

      <label className="block font-bold">
        Anything you would like us to know <span className="font-normal text-muted">(optional)</span>
        <textarea name="note" rows={4} maxLength={2000} className={`${field} py-3`} />
      </label>

      {status === "error" && (
        <p ref={errorRef} tabIndex={-1} role="alert" className="flex items-start gap-2 font-bold text-danger">
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" disabled={status === "submitting"} className="btn-primary min-h-patient px-8 disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Join early access"}
        </button>
        <p className="text-small text-muted">We only use this to contact you about Mind Interface.</p>
      </div>
    </form>
  );
}
