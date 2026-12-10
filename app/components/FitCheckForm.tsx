"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const field = "min-h-12 w-full rounded-md border border-grey-500 bg-white px-3 text-base text-ink";

// Shrink the photo in the browser so it is small enough to send (max 1600px, JPEG).
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("That file doesn't look like a photo."));
      i.src = url;
    });
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function FitCheckForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const file = form.get("photo");
    form.delete("photo");
    const data: Record<string, string> = Object.fromEntries(
      Array.from(form.entries()).map(([k, v]) => [k, String(v)]),
    );
    setStatus("submitting");
    try {
      if (file instanceof File && file.size > 0) data.photo = await shrink(file);
      const res = await fetch("/api/fit-check", {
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
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error && err.message.includes("photo") ? err.message : "Something went wrong. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-xl bg-raised p-6">
        <div className="inline-flex items-center gap-2 text-[22px] font-bold">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
          Got it, thanks
        </div>
        <p className="text-base leading-[26px]">We&apos;ll take a look and email you whether it fits, usually within a day.</p>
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
        Chair make and model, if you know it
        <input name="model" type="text" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
        Photo of your joystick
        <input
          name="photo"
          type="file"
          accept="image/*"
          required
          className="w-full rounded-md border border-grey-500 bg-white p-2.5 text-base text-ink file:mr-3 file:rounded-full file:border-0 file:bg-raised file:px-4 file:py-2 file:text-sm file:font-bold"
        />
        <span className="text-[13px] text-muted">Side-on, with the whole joystick and the armrest in view.</span>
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
        className="btn-outline w-full disabled:opacity-60 sm:col-span-2 sm:w-auto sm:justify-self-start"
      >
        {status === "submitting" ? "Sending…" : "Check my chair"}
      </button>
    </form>
  );
}
