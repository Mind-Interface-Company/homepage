import Link from "next/link";
import LogoMark from "./LogoMark";
import { CONTACT_EMAIL } from "../kit";

const columns = [
  {
    title: "Products",
    links: [
      { href: "/retrofitkit", label: "D-1 retrofit kit" },
      { href: "/retrofitkit#reserve", label: "Reserve" },
      { href: "/retrofitkit#faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#company", label: "About" },
      { href: "/#research", label: "Research" },
      { href: "/updates", label: "Updates" },
      { href: `mailto:${CONTACT_EMAIL}?subject=Careers`, label: "Careers" },
    ],
  },
  {
    title: "Follow",
    links: [
      { href: "#", label: "LinkedIn" }, // TODO
      { href: "#", label: "YouTube" }, // TODO
      { href: "#", label: "Instagram" }, // TODO
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-raised">
      <div className="mx-auto flex max-w-site flex-col gap-10 px-5 pb-8 pt-14 md:px-8">
        <div className="flex flex-wrap gap-x-16 gap-y-8">
          <div className="flex min-w-[240px] flex-1 flex-col gap-2">
            <div className="flex items-center gap-2.5 text-[17px] font-bold">
              <LogoMark className="h-6 w-6 shrink-0" />
              Mind Interface Company
            </div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm leading-7 text-grey-300 hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </div>
          {columns.map((c) => (
            <div key={c.title} className="flex min-w-[120px] flex-col">
              <div className="mb-1.5 text-sm font-bold">{c.title}</div>
              {c.links.map((l) => (
                <Link key={l.label} href={l.href} className="text-sm leading-8 text-grey-300 hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-[#34373a] pt-5 text-[13px] text-grey-500">
          <span>© 2026 Tiger and Wolf Pte Ltd, trading as Mind Interface Company. Singapore.</span>
          <span className="flex gap-5">
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/refunds" className="hover:text-white">Refund policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
