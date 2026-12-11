"use client";

import { useState } from "react";
import Link from "next/link";
import { DEPOSIT, EEG_ADDON } from "../kit";

type Status = "idle" | "submitting" | "error";

const field =
  "min-h-12 w-full rounded-md border border-grey-500 bg-white px-3 text-base text-ink";

export default function ReserveForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("submitting");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.url) {
        setStatus("error");
        setErrorMsg(body?.error ?? "Something went wrong. Please try again.");
        return;
      }
      // Off to Stripe's secure payment page; it sends people back to /retrofitkit/reserved.
      window.location.href = body.url;
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please check your connection and try again.");
    }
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
      <label className="flex flex-col gap-1.5 text-sm">
        Use it with
        <select name="useWith" className={field}>
          <option>Powered chair</option>
          <option>Mobility scooter</option>
          <option>Robot or RC platform</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        Control
        <select name="band" className={field}>
          <option>Armband control (included)</option>
          <option>{`Armband + mind control (+${EEG_ADDON})`}</option>
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        Make and model (optional)
        <input name="model" type="text" className={field} />
      </label>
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
        {status === "submitting" ? "Opening secure payment…" : `Reserve for ${DEPOSIT}`}
      </button>
      <p className="text-[13px] leading-5 text-muted sm:col-span-2">
        You&apos;ll pay on Stripe&apos;s secure page by card or PayNow. Fully refundable until your kit ships. By reserving you agree to our{" "}
        <Link href="/terms" className="link">terms</Link> and <Link href="/refunds" className="link">refund policy</Link>.
      </p>
    </form>
  );
}
