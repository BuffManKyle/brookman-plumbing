import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://brookmanplumbing.com/sitemap.xml",
    host: "https://brookmanplumbing.com",
  };
}
