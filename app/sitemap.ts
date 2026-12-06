import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/metadata";
export const dynamic = "force-static";

const routes = [
  "/",
  "/about/",
  "/projects/",
  "/projects/eduprova/",
  "/projects/netmirror/",
  "/projects/vayro/",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: new URL(route.replace(/^\/+/, ""), `${siteConfig.url}/`).toString(),
    lastModified,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
