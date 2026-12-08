// Video block inside an Updates post.
export default function PostVideo({ src, poster, loop }: { src: string; poster?: string; loop?: boolean }) {
  return (
    <video
      src={src}
      poster={poster || undefined}
      controls={!loop}
      autoPlay={loop}
      muted={loop}
      loop={loop}
      playsInline
      preload="metadata"
      className="mx-auto my-8 block max-h-[80vh] w-auto max-w-full rounded-xl bg-raised"
    />
  );
}
