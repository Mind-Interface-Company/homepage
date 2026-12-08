import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { formatDate, getUpdate, getUpdates } from "../../lib/updates";
import { mdxComponents } from "../mdx-components";

export async function generateStaticParams() {
  return (await getUpdates()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getUpdate(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — Mind Interface Company`,
    description: post.summary || undefined,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary || undefined,
      publishedTime: post.date,
      images: post.cover ? [post.cover] : undefined,
    },
    twitter: { card: post.cover ? "summary_large_image" : "summary" },
  };
}

export default async function UpdatePost({ params }: { params: { slug: string } }) {
  const post = await getUpdate(params.slug);
  if (!post) notFound();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[760px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
        <Link href="/updates" className="link text-sm">
          ← All updates
        </Link>
        <p className="mt-8 text-sm text-muted">{formatDate(post.date)}</p>
        <h1 className="mt-2 text-[34px] font-bold leading-[40px] tracking-[-0.02em] md:text-[44px] md:leading-[50px]">{post.title}</h1>
        {post.summary && <p className="mt-4 text-[19px] leading-[30px] text-muted">{post.summary}</p>}
        {post.cover && !/<Video\b/.test(post.content) && (
          <Image
            src={post.cover}
            alt=""
            width={1440}
            height={960}
            priority
            sizes="(max-width: 768px) 100vw, 760px"
            className="mt-8 h-auto w-full rounded-xl"
          />
        )}
        <article className="post mt-8">
          {/* Posts come only from people with write access to the repo. Allow simple
              expressions like loop={true} that the editor writes; dangerous JS stays blocked. */}
          <MDXRemote source={post.content} components={mdxComponents} options={{ blockJS: false }} />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
