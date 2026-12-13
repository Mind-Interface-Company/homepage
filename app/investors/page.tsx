import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { CONTACT_EMAIL } from "../kit";
import { formatDate, getInvestorUpdates } from "../lib/updates";

// Hidden section: not linked from the site, and kept out of search engines.
export const metadata: Metadata = {
  title: "Investor updates — Mind Interface Company",
  description: "Letters and updates for Mind Interface Company's investors and friends.",
  robots: { index: false, follow: false },
};

export default async function InvestorsPage() {
  const updates = await getInvestorUpdates();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[760px] px-5 pb-20 pt-12 md:px-8 md:pt-16">
        <p className="inline-flex items-center gap-2 font-mono text-[13px] text-muted">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
          For investors and friends
        </p>
        <h1 className="mt-3 text-[40px] font-bold leading-[44px] tracking-[-0.025em] md:text-[48px] md:leading-[52px]">Investor updates</h1>
        <p className="mt-3 text-[17px] leading-[27px] text-muted">
          What we&apos;ve been building, what we&apos;ve learned, and where we need help. A new update every month.
        </p>
        <div className="mt-10 border-b border-line">
          {updates.map((u) => (
            <Link key={u.slug} href={`/investors/${u.slug}`} className="group flex flex-col gap-1.5 border-t border-line py-6">
              <span className="text-sm text-muted">{formatDate(u.date, u.period === "month" ? "short" : "long")}</span>
              <span className="text-[22px] font-bold leading-7 group-hover:underline group-hover:underline-offset-4">{u.title}</span>
              {u.summary && <span className="text-base leading-[26px] text-muted">{u.summary}</span>}
            </Link>
          ))}
        </div>
        <p className="mt-8 text-[15px] leading-6 text-muted">
          Questions, or want the full data room? Email <a href={`mailto:${CONTACT_EMAIL}?subject=MIC%20investor%20update`} className="link">{CONTACT_EMAIL}</a>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
