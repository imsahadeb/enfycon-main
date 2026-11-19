import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import AboutWhoWeAre from "@/components/sections/about/AboutWhoWeAre";
import AboutWhatWeDo from "@/components/sections/about/AboutWhatWeDo";
import AboutServicesProvide from "@/components/sections/about/AboutServicesProvide";
import AboutCompanyLocation from "@/components/sections/about/AboutCompanyLocation";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
	title: "About Us | Alcalix Systems Inc. & Enterprise IT & AI Solutions",
	description: "Learn about Alcalix Systems Inc. Enterprise IT staffing, industrial workforce solutions, and intelligent AI systems headquartered in Southlake, Texas.",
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
						<HeaderSpace />
						<FullScreenHero
							title={"About Alcalix Systems Inc."}
							text={[
								"Empowering modern enterprises through scalable IT talent, skilled industrial workforce solutions, and intelligent technology.",
								"Headquartered in Southlake, Texas, we partner with clients across North America and global markets to deliver speed, precision, and dependable execution.",
							]}
							breadcrums={[{ name: "About Us", path: "/about" }]}
							image={"/images/bg/service-banner.jpg"}
							id="about-overview"
						/>
						<AboutWhoWeAre />
						<AboutWhatWeDo />
						<AboutServicesProvide />
						<AboutCompanyLocation />
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
