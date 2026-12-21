import { collection, config, fields } from "@keystatic/core";
import { block } from "@keystatic/core/content-components";
import MediaUploadField from "./app/components/MediaUploadField";

// Blocks that can be placed inside posts and investor updates.
const postComponents = {
  Video: block({
    label: "Video",
    description: "Upload a clip (stored in Vercel Blob) or paste a link.",
    schema: {
      src: fields.url({ label: "Video URL", validation: { isRequired: true } }),
      poster: fields.url({ label: "Poster image URL (optional)" }),
      loop: fields.checkbox({ label: "Autoplay muted on loop", defaultValue: false }),
    },
    NodeView: ({ value, onChange, onRemove }) => (
      <MediaUploadField
        kind="video"
        url={value.src ?? ""}
        onUrl={(src) => onChange({ ...value, src })}
        onRemove={onRemove}
      />
    ),
  }),
  YouTube: block({
    label: "YouTube video",
    description: "Paste a YouTube link.",
    schema: {
      url: fields.url({ label: "YouTube link", validation: { isRequired: true } }),
      caption: fields.text({ label: "Caption (optional)" }),
    },
  }),
  Model3D: block({
    label: "3D model",
    description: "An interactive 3D model (.glb). Visitors can drag to rotate it.",
    schema: {
      src: fields.url({ label: "Model URL (.glb)", validation: { isRequired: true } }),
      height: fields.integer({ label: "Height in pixels", defaultValue: 420 }),
    },
    NodeView: ({ value, onChange, onRemove }) => (
      <MediaUploadField
        kind="model"
        url={value.src ?? ""}
        onUrl={(src) => onChange({ ...value, src })}
        onRemove={onRemove}
      />
    ),
  }),
};

// Editor at /keystatic. On the live site it signs in with GitHub and commits to
// the repo, which triggers a deploy; anyone with write access to the repo can
// edit. GitHub mode switches on once the Keystatic GitHub App's variables are set
// (NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG etc.); until then, and in local
// development, it edits files on disk.
export const githubMode = Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG) && process.env.NODE_ENV !== "development";

export default config({
  storage: githubMode
    ? { kind: "github", repo: { owner: "Mind-Interface-Company", name: "homepage" } }
    : { kind: "local" },
  ui: {
    brand: { name: "Mind Interface" },
  },
  collections: {
    updates: collection({
      label: "Updates",
      slugField: "title",
      path: "content/updates/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Date", validation: { isRequired: true }, defaultValue: { kind: "today" } }),
        summary: fields.text({
          label: "Summary",
          description: "One or two sentences. Shown in lists, link previews and the RSS feed.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: "Optional. Used for link previews and at the top of the post.",
          directory: "public/updates",
          publicPath: "/updates/",
        }),
        draft: fields.checkbox({ label: "Draft", description: "Drafts are saved but not shown on the site.", defaultValue: false }),
        content: fields.mdx({
          label: "Post",
          options: {
            image: { directory: "public/updates", publicPath: "/updates/" },
          },
          components: postComponents,
          }),
      },
    }),
    investorUpdates: collection({
      label: "Investor updates",
      slugField: "title",
      path: "content/investor-updates/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" }, slug: { label: "Link", description: "e.g. 2027-01 or 2026-year-in-review" } }),
        date: fields.date({ label: "Date", validation: { isRequired: true }, defaultValue: { kind: "today" } }),
        period: fields.select({
          label: "Covers",
          description: "Used to list the public Updates posts from the same month or year under the letter.",
          options: [
            { label: "A month", value: "month" },
            { label: "A year", value: "year" },
          ],
          defaultValue: "month",
        }),
        summary: fields.text({ label: "Summary", description: "One or two sentences shown in the list of updates.", multiline: true }),
        materials: fields.array(
          fields.object({
            label: fields.text({ label: "Name", validation: { isRequired: true } }),
            url: fields.url({ label: "Link (Google Drive, Docsend, a PDF…)", validation: { isRequired: true } }),
            note: fields.text({ label: "Note (optional)", description: "e.g. PDF, 12 slides" }),
          }),
          { label: "Materials to download", itemLabel: (p) => p.fields.label.value || "Untitled" },
        ),
        draft: fields.checkbox({ label: "Draft", description: "Drafts are saved but not shown.", defaultValue: false }),
        content: fields.mdx({
          label: "Letter",
          options: { image: { directory: "public/investors", publicPath: "/investors/" } },
          components: postComponents,
        }),
      },
    }),
  },
});
