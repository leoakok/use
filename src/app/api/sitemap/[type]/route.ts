import { NextRequest, NextResponse } from "next/server";
import {
  getProjectsFromAirtable,
  getBlogPostsFromAirtable,
  getServicesFromAirtable,
} from "@/lib/airtable";

type SitemapParams = {
  params: Promise<{
    type: string;
  }>;
};

function generateSitemapXML(
  urls: Array<{
    loc: string;
    lastmod?: string;
    changefreq?: string;
    priority?: string;
  }>
) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      (url) => `
  <url>
    <loc>${url.loc}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ""}
    ${url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : ""}
    ${url.priority ? `<priority>${url.priority}</priority>` : ""}
  </url>`
    )
    .join("")}
</urlset>`;
}

export async function GET(request: NextRequest, props: SitemapParams) {
  const params = await props.params;
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://useefficiently.com";
  let urls: Array<{
    loc: string;
    lastmod?: string;
    changefreq?: string;
    priority?: string;
  }> = [];

  try {
    switch (params.type) {
      case "blog":
        const posts = await getBlogPostsFromAirtable();
        if (posts) {
          urls = posts.map((post) => ({
            loc: `${baseUrl}/blog/${post.slug}`,
            lastmod: new Date(post.date).toISOString(),
            changefreq: "weekly",
            priority: post.featured ? "0.8" : "0.6",
          }));
        }
        break;

      case "portfolio":
        const projects = await getProjectsFromAirtable();
        if (projects) {
          urls = projects.map((project) => ({
            loc: `${baseUrl}/portfolio/${project.slug}`,
            changefreq: "monthly",
            priority: project.featured ? "0.9" : "0.7",
          }));
        }
        break;

      case "services":
        const services = await getServicesFromAirtable();
        if (services) {
          urls = services.map((service) => ({
            loc: `${baseUrl}/services/${service.slug}`,
            changefreq: "monthly",
            priority: "0.9",
          }));
        }
        break;

      default:
        return new NextResponse("Not found", { status: 404 });
    }

    const sitemap = generateSitemapXML(urls);

    return new NextResponse(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control":
          "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error(`Error generating ${params.type} sitemap:`, error);
    return new NextResponse("Error generating sitemap", { status: 500 });
  }
}
