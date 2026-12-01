import siteConfig from "@/config/siteConfig";

export default function robots() {
	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
				disallow: ["/api/", "/password", "/error"],
			},
		],
		sitemap: `${siteConfig.company.url}/sitemap.xml`,
	};
}
