import type { APIRoute } from "astro";
import { SITE } from "../config";

const items = [
  {
    title: "Brian Paintsil",
    path: "/",
    description:
      "Software engineer and data scientist. He builds web and mobile systems, and he consults with Goal.ai.",
  },
  {
    title: "Projects",
    path: "/projects/",
    description:
      "Client work for Goal.ai, TransformVXR, CalBank, and Alpha TV, plus studio products, an ESLint package, and experiments.",
  },
  {
    title: "Publications",
    path: "/publications/",
    description: "Publications from Brian Paintsil. Writing will be listed here.",
  },
];

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const GET: APIRoute = () => {
  const entries = items
    .map((item) => {
      const link = new URL(item.path, SITE.website).href;
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid>${escapeXml(link)}</guid>
      <description>${escapeXml(item.description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE.title)}</title>
    <link>${escapeXml(SITE.website)}</link>
    <description>${escapeXml("Updates from Brian Paintsil's site.")}</description>
${entries}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
