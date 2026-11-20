import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import AboutWhoWeAre from "@/components/sections/about/AboutWhoWeAre";
import AboutWhatWeDo from "@/components/sections/about/AboutWhatWeDo";
import AboutServicesProvide from "@/components/sections/about/AboutServicesProvide";
import AboutCompanyLocation from "@/components/sections/about/AboutCompanyLocation";
import USStaffingProcess from "@/components/sections/process/USStaffingProcess";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import siteConfig from "@/config/siteConfig";

export const metadata = constructMetadata({
	title: `About Us | ${siteConfig.company.name} & Enterprise IT & AI Solutions`,
	description: `Learn about ${siteConfig.company.name}. Enterprise IT staffing, industrial workforce solutions, and intelligent AI systems located in ${siteConfig.address.city}, ${siteConfig.address.stateFull}.`,
	image: "/images/bg/service-banner.jpg",
});

export default function About() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<FullScreenHero
							title={`About ${siteConfig.company.name}`}
							text={[
								"Empowering modern enterprises through scalable IT talent, skilled industrial workforce solutions, and intelligent technology.",
								`Located in ${siteConfig.address.city}, ${siteConfig.address.stateFull}, we partner with clients across the United States to deliver speed, precision, and dependable execution.`,
							]}
							breadcrums={[{ name: "About Us", path: "/about" }]}
							image={"/images/bg/service-banner.jpg"}
							id="about-overview"
						/>
						<AboutWhoWeAre />
						<AboutWhatWeDo />
						<AboutServicesProvide />
						<USStaffingProcess id="about-us-staffing-process" />
						<AboutCompanyLocation />
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
