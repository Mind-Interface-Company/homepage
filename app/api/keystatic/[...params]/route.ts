import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { githubMode } from "../../../../keystatic.config";

// On the live site the editor only works in GitHub mode. Until the Keystatic
// GitHub App is set up, its API answers 404 there.
const disabled = process.env.NODE_ENV === "production" && !githubMode;
const notReady = () => new Response("Editor not set up yet", { status: 404 });
const handler = disabled ? { GET: notReady, POST: notReady } : makeRouteHandler({ config });

export const { GET, POST } = handler;
