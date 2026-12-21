// YouTube block inside an Updates post or investor update.
function videoId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m?.[1];
}

export default function YouTubeEmbed({ url, caption }: { url: string; caption?: string }) {
  const id = videoId(url);
  if (!id) return null;
  return (
    <figure className="my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-raised">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
          title={caption || "YouTube video"}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
