import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextRequest, NextResponse } from "next/server";

// Signs browser uploads to Vercel Blob for the Keystatic editor.
// Only people who can push to the site's GitHub repo may upload: we check the
// GitHub token Keystatic stores in a cookie when they sign in.
const REPO = "Mind-Interface-Company/homepage";
const MAX_BYTES = 500 * 1024 * 1024;

async function canEdit(req: NextRequest) {
  if (process.env.NODE_ENV === "development") return true;
  const token = req.cookies.get("keystatic-gh-access-token")?.value;
  if (!token) return false;
  const res = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!res.ok) return false;
  const repo = await res.json();
  return Boolean(repo?.permissions?.push);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as HandleUploadBody;
  try {
    const json = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async () => {
        // The token request comes from the editor's browser; the completion
        // callback comes from Vercel and needs no editor check.
        if (!(await canEdit(req))) throw new Error("Sign in to the editor at /keystatic first.");
        return {
          allowedContentTypes: ["video/mp4", "video/webm", "video/quicktime", "model/gltf-binary", "application/octet-stream"],
          maximumSizeInBytes: MAX_BYTES,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(json);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Upload not allowed" }, { status: 400 });
  }
}
