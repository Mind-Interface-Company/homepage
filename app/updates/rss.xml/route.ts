import { getUpdates } from "../../lib/updates";

const SITE = "https://mindinterface.co";
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

export async function GET() {
  const posts = await getUpdates();
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE}/updates/${p.slug}</link>
      <guid>${SITE}/updates/${p.slug}</guid>
      <pubDate>${new Date(p.date + "T00:00:00+08:00").toUTCString()}</pubDate>
      <description>${esc(p.summary)}</description>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Mind Interface Company — Updates</title>
    <link>${SITE}/updates</link>
    <description>Demos, research and news from Mind Interface Company.</description>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
