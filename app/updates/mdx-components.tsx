import Image from "next/image";
import type { ComponentProps } from "react";
import PostVideo from "../components/PostVideo";
import Model3DViewer from "../components/Model3DViewer";
import YouTubeEmbed from "../components/YouTubeEmbed";

// Components available inside Updates posts (MDX).
export const mdxComponents = {
  Video: PostVideo,
  Model3D: Model3DViewer,
  YouTube: YouTubeEmbed,
  img: (props: ComponentProps<"img">) =>
    props.src?.startsWith("/") ? (
      <Image
        src={props.src}
        alt={props.alt ?? ""}
        width={1440}
        height={960}
        sizes="(max-width: 768px) 100vw, 720px"
        className="my-8 h-auto w-full rounded-xl"
      />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img {...props} alt={props.alt ?? ""} className="my-8 h-auto w-full rounded-xl" />
    ),
  a: (props: ComponentProps<"a">) => {
    const external = props.href?.startsWith("http");
    return <a {...props} className="link" {...(external ? { target: "_blank", rel: "noreferrer" } : {})} />;
  },
};
