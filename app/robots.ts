import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Moteurs de recherche et assistants IA : tous bienvenus. Les robots des IA sont
 * nommés pour que l'autorisation soit explicite, y compris pour leur recherche
 * en direct (ChatGPT, Claude, Perplexity, Gemini, Apple, Copilot via Bing).
 */
const aiBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiBots, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
