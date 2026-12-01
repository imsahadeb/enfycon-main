import { Mona_Sans } from "next/font/google";
import "react-range-slider-input/dist/style.css";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "./assets/css/animate.min.css";
import "./assets/css/bexon-icons.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/font-awesome-pro.min.css";
import "./assets/css/glightbox.min.css";
import "./assets/css/meanmenu.css";
import "./assets/css/nice-select2.css";
import "./assets/css/odometer-theme-default.css";
import "./globals.scss";
import "./tailwind.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

const bodyFont = Mona_Sans({
	variable: "--tj-ff-body",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});
const headingFont = Mona_Sans({
	variable: "--tj-ff-heading",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});

import { constructMetadata } from "@/libs/seo";
import siteConfig from "@/config/siteConfig";

export const metadata = constructMetadata({
	canonicalUrl: "/",
});

const organizationJsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: siteConfig.company.name,
	url: siteConfig.company.url,
	logo: `${siteConfig.company.url}${siteConfig.logo}`,
	email: siteConfig.email,
	address: {
		"@type": "PostalAddress",
		streetAddress: siteConfig.address.street,
		addressLocality: siteConfig.address.city,
		addressRegion: siteConfig.address.state,
		postalCode: siteConfig.address.zip,
		addressCountry: siteConfig.address.country,
	},
	sameAs: [
		siteConfig.socialLinks.linkedin,
		siteConfig.socialLinks.instagram,
		siteConfig.socialLinks.twitter,
	].filter(Boolean),
};

const websiteJsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: siteConfig.company.name,
	url: siteConfig.company.url,
};

import { LoadingProvider } from "@/components/shared/others/LoadingProvider";
import CookieConsent from "@/components/shared/CookieConsent";

export default function RootLayout({ children }) {
	return (
		<html lang="en" data-scroll-behavior="smooth" dir="ltr">
			<body className={`${bodyFont.variable} ${headingFont.variable}`} suppressHydrationWarning>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
				/>
				<LoadingProvider>
					{children}
					<CookieConsent />
					<SpeedInsights />
					<Analytics />
				</LoadingProvider>
			</body>
		</html>
	);
}
