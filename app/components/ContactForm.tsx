"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const field = "min-h-12 w-full rounded-md border border-grey-500 bg-white px-3 text-base text-ink";

const TOPICS = ["Using it myself or for someone I care for", "Clinical or research", "Investing", "Partnership", "Press", "Something else"];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = { ...Object.fromEntries(new FormData(e.currentTarget).entries()), page: window.location.pathname };
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setStatus("error");
        setErrorMsg(body?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-xl bg-raised p-6">
        <div className="inline-flex items-center gap-2 text-[22px] font-bold">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
          Thanks, we&apos;ve got your message
        </div>
        <p className="text-base leading-[26px]">We&apos;ll reply by email, usually within two working days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5 text-sm">
        Name
        <input name="name" type="text" autoComplete="name" required className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        Email
        <input name="email" type="email" autoComplete="email" inputMode="email" required className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        What&apos;s it about?
        <select name="topic" className={field}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        Message
        <textarea name="message" required rows={5} className={`${field} py-3`} />
      </label>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-[#a3262a] sm:col-span-2">
          ⚠ {errorMsg}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full disabled:opacity-60 sm:col-span-2 sm:w-auto sm:justify-self-start"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
