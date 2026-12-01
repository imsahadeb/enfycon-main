import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import siteConfig from "@/config/siteConfig";

import ContactHeroHub from "@/components/sections/contacts/ContactHeroHub";
import ContactTeamsGrid from "@/components/sections/contacts/ContactTeamsGrid";
import ContactProcessSteps from "@/components/sections/contacts/ContactProcessSteps";
import ContactHeadquartersMap from "@/components/sections/contacts/ContactHeadquartersMap";

export const metadata = constructMetadata({
    title: `Contact Us | ${siteConfig.company.name} IT & Staffing Solutions`,
    description: `Get in touch with ${siteConfig.company.name}. Specialized U.S. IT and non-IT staffing solutions located in ${siteConfig.address.city}, ${siteConfig.address.stateFull}.`,
    image: "/images/bg/service-banner.jpg",
    canonicalUrl: "/contact-us",
});

export default function ContactUs() {
    return (
        <div>
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <ContactHeroHub />
                        <ContactTeamsGrid />
                        <ContactProcessSteps />
                        <ContactHeadquartersMap />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
