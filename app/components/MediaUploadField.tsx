"use client";

import { useRef, useState } from "react";
import { upload } from "@vercel/blob/client";

// Editor-only control for the Video and 3D model blocks in Keystatic.
// Uploads go straight from the browser to Vercel Blob (large files are fine);
// /api/media-upload only signs the upload after checking the editor's GitHub access.

type Props = {
  kind: "video" | "model";
  url: string;
  onUrl: (url: string) => void;
  onRemove: () => void;
};

const ACCEPT = { video: "video/mp4,video/webm,video/quicktime", model: ".glb,model/gltf-binary" };

export default function MediaUploadField({ kind, url, onUrl, onRemove }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function onFile(file: File) {
    setError("");
    setProgress(0);
    try {
      const safe = file.name.toLowerCase().replace(/[^a-z0-9.\-]+/g, "-");
      const res = await upload(`updates/${safe}`, file, {
        access: "public",
        handleUploadUrl: "/api/media-upload",
        multipart: file.size > 20 * 1024 * 1024,
        onUploadProgress: (e) => setProgress(Math.round(e.percentage)),
      });
      onUrl(res.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setProgress(null);
    }
  }

  const box: React.CSSProperties = {
    border: "1px solid #c9ccce",
    borderRadius: 8,
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    fontSize: 14,
  };

  return (
    <div style={box} contentEditable={false}>
      <strong>{kind === "video" ? "Video" : "3D model"}</strong>
      {url && kind === "video" && <video src={url} controls style={{ maxWidth: "100%", maxHeight: 240, borderRadius: 6 }} />}
      <input
        type="url"
        placeholder={kind === "video" ? "https://…mp4" : "https://…glb"}
        value={url}
        onChange={(e) => onUrl(e.target.value)}
        style={{ padding: 8, border: "1px solid #c9ccce", borderRadius: 6 }}
      />
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button type="button" onClick={() => input.current?.click()} disabled={progress !== null}>
          {progress !== null ? `Uploading… ${progress}%` : `Upload ${kind === "video" ? "video" : ".glb"}`}
        </button>
        <button type="button" onClick={onRemove}>
          Remove block
        </button>
      </div>
      <input
        ref={input}
        type="file"
        accept={ACCEPT[kind]}
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
      {error && <span style={{ color: "#a3262a" }}>{error}</span>}
    </div>
  );
}
