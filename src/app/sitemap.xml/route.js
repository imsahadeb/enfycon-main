import siteConfig from "@/config/siteConfig";
import { serviceCategories } from "@/data/servicesData";
import { usStaffingCategories } from "@/data/usStaffingServices";
import { industriesData } from "@/data/industriesData";
import { productsData } from "@/data/productsData";
import getTeamMembers from "@/libs/getTeamMembers";

function escapeXml(str) {
	return String(str)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export async function GET() {
	const baseUrl = siteConfig.company.url;
	const lastMod = new Date().toISOString();

	const staticRoutes = [
		{ path: "/", changefreq: "weekly", priority: "1.0" },
		{ path: "/about", changefreq: "monthly", priority: "0.8" },
		{ path: "/services", changefreq: "monthly", priority: "0.8" },
		{ path: "/industries", changefreq: "monthly", priority: "0.8" },
		{ path: "/products", changefreq: "monthly", priority: "0.8" },
		{ path: "/team", changefreq: "monthly", priority: "0.8" },
		{ path: "/contact-us", changefreq: "monthly", priority: "0.8" },
		{ path: "/privacy-policy", changefreq: "monthly", priority: "0.8" },
		{ path: "/terms-and-conditions", changefreq: "monthly", priority: "0.8" },
		{ path: "/sitemap", changefreq: "monthly", priority: "0.8" },
	];

	const allCategories = [...serviceCategories, ...usStaffingCategories];

	const dynamicRoutes = [
		...allCategories.map((cat) => ({
			path: `/services/${cat.id}`,
			changefreq: "monthly",
			priority: "0.7",
		})),
		...allCategories.flatMap((cat) =>
			(cat.services || []).map((service) => ({
				path: `/services/${cat.id}/${service.id}`,
				changefreq: "monthly",
				priority: "0.7",
			}))
		),
		...(industriesData || []).map((ind) => ({
			path: `/industries/${ind.id}`,
			changefreq: "monthly",
			priority: "0.7",
		})),
		...(productsData || []).map((prod) => ({
			path: `/products/${prod.id}`,
			changefreq: "monthly",
			priority: "0.7",
		})),
		...(getTeamMembers() || []).map((member) => ({
			path: `/team/${member.id}`,
			changefreq: "monthly",
			priority: "0.5",
		})),
	];

	const urls = [...staticRoutes, ...dynamicRoutes]
		.map(
			({ path, changefreq, priority }) =>
				`  <url>\n    <loc>${escapeXml(`${baseUrl}${path}`)}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
		)
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

	return new Response(xml, {
		status: 200,
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600, s-maxage=3600",
		},
	});
}
