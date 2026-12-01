import siteConfig from "@/config/siteConfig";

export default function manifest() {
	return {
		name: siteConfig.company.name,
		short_name: siteConfig.company.shortName,
		description: "Alcalix Systems Inc. provides U.S. IT and Non-IT staffing solutions.",
		start_url: "/",
		display: "standalone",
		background_color: "#0B1F3A",
		theme_color: "#0B1F3A",
		icons: [
			{
				src: "/logo/app-icons/png/android-chrome-192.png",
				sizes: "192x192",
				type: "image/png",
			},
			{
				src: "/logo/app-icons/png/android-chrome-512.png",
				sizes: "512x512",
				type: "image/png",
			},
			{
				src: "/logo/app-icons/png/maskable-512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
	};
}
