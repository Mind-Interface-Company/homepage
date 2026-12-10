"use client";

import { useState } from "react";
import { DEPOSIT, EEG_ADDON } from "../kit";

type Status = "idle" | "submitting" | "success" | "error";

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
      const res = await fetch("/api/reserve", {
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
          You&apos;re on the list
        </div>
        <p className="text-base leading-[26px]">
          We&apos;ve saved your place. We&apos;ll email you a link to pay your {DEPOSIT} deposit and confirm your kit.
        </p>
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
        {status === "submitting" ? "Saving…" : `Reserve for ${DEPOSIT}`}
      </button>
    </form>
  );
}
