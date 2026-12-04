import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-inverse text-ink-inverse">
      <div className="page grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-bold">
            <span className="h-3.5 w-3.5 rounded-full bg-accent" aria-hidden="true" />
            Mind Interface Company
          </p>
          <p className="mt-4 max-w-sm text-muted-inverse">
            Non-invasive brain–computer interfaces, designed in Singapore.
          </p>
          <p className="mt-6">
            <a href="mailto:jackie@mindinterface.co" className="underline underline-offset-4">
              jackie@mindinterface.co
            </a>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-1">
            <li><Link href="/technology" className="flex min-h-target items-center hover:underline">How it works</Link></li>
            <li><Link href="/team" className="flex min-h-target items-center hover:underline">About</Link></li>
            <li><Link href="/early-access" className="flex min-h-target items-center hover:underline">Register interest</Link></li>
          </ul>
        </nav>
        <div className="text-small text-muted-inverse md:text-right">
          <Link href="/privacy" className="flex min-h-target items-center hover:underline md:justify-end">
            Privacy
          </Link>
          <p className="mt-2">© {new Date().getFullYear()} Mind Interface Company</p>
        </div>
      </div>
    </footer>
  );
}
