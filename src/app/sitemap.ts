import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { DOC_PAGES, docHref } from "@/content";
import { VIDEOS, videoHref } from "@/content/videos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/guide/ai-check/",
    "/guide/prompts/",
    "/guide/glossary/",
    "/guide/troubles/",
    ...DOC_PAGES.map((d) => docHref(d)),
    ...VIDEOS.map((v) => videoHref(v.code)),
  ];
  const uniq = [...new Set(paths.map((p) => (p.endsWith("/") ? p : `${p}/`)))];
  return uniq.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly", priority: p === "/" ? 1 : 0.7 }));
}
