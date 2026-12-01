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
	title: `About Us | ${siteConfig.company.name} U.S. Staffing`,
	description: `Learn about ${siteConfig.company.name}, a U.S. staffing partner for IT, non-IT, contract, temporary, and permanent hiring in ${siteConfig.address.city}, ${siteConfig.address.stateFull}.`,
	image: "/images/us-staffing/it-staffing.jpg",
	canonicalUrl: "/about",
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
								"We help U.S. employers find the people they need across technology, business, and operations roles.",
								`Based in ${siteConfig.address.city}, ${siteConfig.address.stateFull}, we support contract, temporary, contract-to-hire, and permanent hiring across the United States.`,
							]}
							breadcrums={[{ name: "About Us", path: "/about" }]}
							image={"/images/us-staffing/it-staffing.jpg"}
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
