"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/retrofitkit", label: "D1 retrofit kit" },
  { href: "/#research", label: "Research" },
  { href: "/#updates", label: "Updates" },
  { href: "/#company", label: "Company" },
];

export function Logo() {
  return (
    <Link href="/" className="flex min-h-12 items-center gap-2.5 text-[17px] font-bold tracking-[-0.01em]">
      <span aria-hidden="true" className="inline-block h-4 w-4 rounded-full bg-accent" />
      Mind Interface Company
    </Link>
  );
}

export default function SiteHeader({ showReserve = true }: { showReserve?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-site items-center gap-6 px-5 py-1.5 md:px-8">
        <div className="mr-auto">
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-12 items-center px-2.5 text-[15px]">
              {l.label}
            </Link>
          ))}
        </nav>
        {showReserve && (
          <Link href="/retrofitkit#reserve" className="btn-outline hidden md:inline-flex">
            Reserve
          </Link>
        )}
        <button
          type="button"
          className="inline-flex min-h-12 items-center px-2 text-[15px] font-bold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line px-5 pb-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-line text-[17px]"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/retrofitkit#reserve" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            Reserve a D1
          </Link>
        </nav>
      )}
    </header>
  );
}
