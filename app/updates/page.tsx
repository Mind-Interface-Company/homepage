import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LogoMark from "../components/LogoMark";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { formatDate, getUpdates } from "../lib/updates";

export const metadata: Metadata = {
  title: "Updates — Mind Interface Company",
  description: "Demos, research and news from Mind Interface Company.",
  alternates: { types: { "application/rss+xml": "/updates/rss.xml" } },
};

export default async function UpdatesPage() {
  const posts = await getUpdates();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-site px-5 pb-20 pt-12 md:px-8 md:pt-16">
        <h1 className="text-[40px] font-bold leading-[44px] tracking-[-0.025em] md:text-[48px] md:leading-[52px]">Updates</h1>
        <p className="mt-3 max-w-[560px] text-[17px] leading-[27px] text-muted">Demos, research and news from the team.</p>
        <div className="mt-10 border-b border-line">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/updates/${p.slug}`}
              className="group grid grid-cols-[96px_1fr] items-start gap-4 border-t border-line py-6 sm:grid-cols-[160px_1fr] sm:gap-6"
            >
              <span className="relative block aspect-square w-full overflow-hidden rounded-lg bg-raised">
                {p.cover ? (
                  <Image src={p.cover} alt="" fill sizes="160px" className="object-cover" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center">
                    <LogoMark className="h-1/3 w-1/3 opacity-90" />
                  </span>
                )}
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="text-sm text-muted">{formatDate(p.date)}</span>
                <span className="text-[20px] font-bold leading-7 tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                {p.summary && <span className="max-w-[680px] text-base leading-[26px] text-muted">{p.summary}</span>}
              </span>
            </Link>
          ))}
          {posts.length === 0 && <p className="border-t border-line py-6 text-muted">No updates yet.</p>}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
