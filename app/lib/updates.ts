import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";

// Reads posts from content/updates at build time. In production the editor
// commits to GitHub, which redeploys the site with the new post.
const reader = createReader(process.cwd(), config);

export type UpdateMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  cover: string | null;
};

export async function getUpdates(): Promise<UpdateMeta[]> {
  const all = await reader.collections.updates.all();
  return all
    .filter((p) => !p.entry.draft)
    .map((p) => ({
      slug: p.slug,
      title: p.entry.title,
      date: p.entry.date ?? "",
      summary: p.entry.summary ?? "",
      cover: p.entry.cover ?? null,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function getUpdate(slug: string) {
  const p = await reader.collections.updates.read(slug);
  if (!p || p.draft) return null;
  return {
    slug,
    title: p.title,
    date: p.date ?? "",
    summary: p.summary ?? "",
    cover: p.cover ?? null,
    content: await p.content(),
  };
}

export const formatDate = (iso: string, style: "short" | "long" = "long") =>
  iso
    ? new Date(iso + "T00:00:00").toLocaleDateString("en-SG", style === "long" ? { day: "numeric", month: "long", year: "numeric" } : { month: "short", year: "numeric" })
    : "";
