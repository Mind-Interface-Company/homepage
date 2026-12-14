import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { mdxComponents } from "../../updates/mdx-components";
import { CONTACT_EMAIL } from "../../kit";
import { formatDate, getInvestorUpdate, getInvestorUpdates, getUpdates } from "../../lib/updates";

export async function generateStaticParams() {
  return (await getInvestorUpdates()).map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const u = await getInvestorUpdate(params.slug);
  if (!u) return {};
  return {
    title: `${u.title} — Mind Interface Company`,
    description: u.summary || undefined,
    robots: { index: false, follow: false },
    openGraph: { title: u.title, description: u.summary || undefined },
  };
}

export default async function InvestorUpdatePage({ params }: { params: { slug: string } }) {
  const u = await getInvestorUpdate(params.slug);
  if (!u) notFound();

  // Public Updates posts from the same month or year, listed under the letter.
  const prefix = u.period === "year" ? u.date.slice(0, 4) : u.date.slice(0, 7);
  const posts = (await getUpdates()).filter((p) => p.date.startsWith(prefix));
  const mail = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[760px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
        <Link href="/investors" className="link text-sm">← All investor updates</Link>
        <p className="mt-8 text-sm text-muted">{formatDate(u.date, u.period === "month" ? "short" : "long")}</p>
        <h1 className="mt-2 text-[34px] font-bold leading-[40px] tracking-[-0.02em] md:text-[44px] md:leading-[50px]">{u.title}</h1>
        {u.summary && <p className="mt-4 text-[19px] leading-[30px] text-muted">{u.summary}</p>}

        <article className="post mt-8">
          <MDXRemote source={u.content} components={mdxComponents} options={{ blockJS: false }} />
        </article>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={mail(`Re: ${u.title}`)} className="btn-primary">Reply to Jackie</a>
          <a href={mail(`I can help: ${u.title}`)} className="btn-outline">I can help with an ask</a>
        </div>

        {u.materials.length > 0 && (
          <section className="mt-14">
            <h2 className="text-[22px] font-bold leading-7">Materials</h2>
            <ul className="mt-4 border-b border-line">
              {u.materials.map((m) => (
                <li key={m.url} className="border-t border-line">
                  <a href={m.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-4">
                    <span className="font-bold group-hover:underline group-hover:underline-offset-4">{m.label}</span>
                    <span className="text-sm text-muted">{m.note ? `${m.note} ↗` : "↗"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {posts.length > 0 && (
          <section className="mt-14">
            <h2 className="text-[22px] font-bold leading-7">{u.period === "year" ? `${prefix} in updates` : "This month in updates"}</h2>
            <ul className="mt-4 border-b border-line">
              {posts.map((p) => (
                <li key={p.slug} className="border-t border-line">
                  <Link href={`/updates/${p.slug}`} className="group grid grid-cols-[90px_1fr] gap-4 py-4">
                    <span className="text-sm text-muted">{formatDate(p.date, "short")}</span>
                    <span className="group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
