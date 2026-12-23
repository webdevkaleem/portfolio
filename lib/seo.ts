import { FALLBACK_SITE_URL } from "./utils";

function normalizeSiteUrl(rawUrl: string) {
  const withProtocol = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
  return withProtocol.replace(/\/+$/, "");
}

function resolveSiteUrl() {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined) ??
    `https://${FALLBACK_SITE_URL}`;

  try {
    return new URL(normalizeSiteUrl(candidate)).toString().replace(/\/$/, "");
  } catch {
    return `https://${FALLBACK_SITE_URL}`;
  }
}

export const siteConfig = {
  name: "Kaleem Bhatti",
  shortName: "webdevkaleem",
  title: "Kaleem Bhatti | Full Stack Developer",
  description:
    "Portfolio of Kaleem Bhatti (webdevkaleem), the full stack developer behind Raabta AI. I design and build web products with Next.js and TypeScript.",
  creator: "Kaleem Bhatti",
  xHandle: "@webdevkaleem",
  url: resolveSiteUrl(),
  locale: "en_US",
  keywords: [
    "Kaleem Bhatti",
    "webdevkaleem",
    "Raabta AI",
    "KALEEM & CO",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Portfolio",
    "Web Development",
  ],
};

export const siteRoutes = [
  "/",
  "/info",
  "/contact",
  "/toolbox",
  "/projects/raabta",
  "/projects/shopnextify",
  "/projects/uploadthingui",
] as const;
