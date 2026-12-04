"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/technology", label: "How it works" },
  { href: "/team", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <nav className="page flex h-[72px] items-center justify-between" aria-label="Main">
        <Link href="/" className="flex min-h-target items-center gap-2.5 font-bold tracking-[-0.01em]">
          <span className="h-3.5 w-3.5 rounded-full bg-accent" aria-hidden="true" />
          Mind Interface Company
        </Link>

        <button
          type="button"
          className="btn-secondary px-4 md:hidden"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul
          id="nav-menu"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[72px] flex-col gap-1 border-b border-line bg-surface px-4 pb-6 pt-2
                      md:static md:flex md:flex-row md:items-center md:gap-2 md:border-0 md:p-0`}
        >
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-target items-center px-3 ${active ? "font-bold underline underline-offset-[6px]" : "hover:underline hover:underline-offset-[6px]"}`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-2 md:ml-2 md:mt-0">
            <Link href="/early-access" className="btn-secondary w-full md:w-auto">
              Register interest
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
