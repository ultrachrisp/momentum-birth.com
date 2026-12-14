import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
	const siteUrl = (site ?? new URL("https://momentum-birth.com")).toString().replace(/\/$/, "");
	const lastmod = new Date().toISOString().split("T")[0];
	const pages = [{ loc: `${siteUrl}/`, lang: "en" }];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
	.map(
		(page) => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="${page.lang}" href="${page.loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${page.loc}" />
  </url>`,
	)
	.join("\n")}
</urlset>
`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
