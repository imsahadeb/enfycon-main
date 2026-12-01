import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import AboutWhoWeAre from "@/components/sections/about/AboutWhoWeAre";
import Hero2 from "@/components/sections/hero/Hero2";
import OurLegacy from "@/components/sections/about/OurLegacy";
import WhatWeExcelAt from "@/components/sections/services/WhatWeExcelAt";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import USStaffingProcess from "@/components/sections/process/USStaffingProcess";
import dynamic from "next/dynamic";
import Cta2 from "@/components/sections/cta/Cta2";

const Faq2 = dynamic(() => import("@/components/sections/faq/Faq2"));
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

import { constructMetadata } from "@/libs/seo";

const staffingFaqs = [
	{
		title: "What types of roles does Alcalix help employers fill?",
		desc: "We support U.S. hiring across IT, business, operations, and skilled workforce roles. The search is shaped around the responsibilities and experience your team needs.",
		initActive: true,
	},
	{
		title: "Which hiring models can we discuss?",
		desc: "We can discuss contract, temporary, contract-to-hire, and direct-hire recruiting based on the role and your hiring plan.",
	},
	{
		title: "Can you help with both IT and non-IT staffing?",
		desc: "Yes. We work on technology roles as well as administrative, HR, finance, customer service, operations, and skilled labor needs.",
	},
	{
		title: "How does the staffing process begin?",
		desc: "We start by learning about the role, required skills, location, schedule, and timing. That helps us align sourcing and screening with your requirements.",
	},
	{
		title: "Where do you recruit candidates?",
		desc: "Alcalix supports employers hiring across the United States. Share the work location and any schedule or work arrangement details when you contact us.",
	},
	{
		title: "What information should we share about an open role?",
		desc: "A job description, must-have skills, team context, location, schedule, hiring model, and target start date are useful details for an initial conversation.",
	},
];

const staffingStrengths = [
	{
		title: "One partner for varied hiring needs",
		desc: "Bring IT, non-IT, and skilled labor searches together with one partner who can support different teams and role types.",
		icon: "fa-regular fa-people-group",
	},
	{
		title: "Role-first candidate matching",
		desc: "We focus each search on the experience, responsibilities, location, and schedule you identify for the role.",
		icon: "fa-regular fa-user-check",
	},
	{
		title: "Flexible ways to hire",
		desc: "Choose contract, temporary, contract-to-hire, or direct-hire support to fit the position and your workforce plan.",
		icon: "fa-regular fa-shuffle",
	},
	{
		title: "Responsive communication",
		desc: "Keep hiring priorities, candidate feedback, and next steps clear as the search moves forward.",
		icon: "fa-regular fa-comments",
	},
];

export const metadata = constructMetadata({
	title: "Alcalix Systems Inc. | U.S. IT & Non-IT Staffing Solutions",
	description: "Alcalix Systems Inc. provides U.S. IT and Non-IT staffing solutions across contract, temporary, contract-to-hire, and permanent hiring.",
	canonicalUrl: "/",
});

export default function Home() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<Hero2 />
						<OurLegacy />
						<WhatWeExcelAt />
						<AboutWhoWeAre homepage />
						<WhyUsSection
							title="Why choose Alcalix"
							description="A practical, people-focused staffing approach helps you find the right talent and keep work moving. We build each search around your roles, team, and hiring plan."
							items={staffingStrengths}
							className="home-staffing-why"
						/>
						<USStaffingProcess id="home-us-staffing-process" compact />
						<Cta2 title="Tell us who you need to hire." buttonText="Talk to a staffing specialist" />
						<Faq2
							type={2}
							data={staffingFaqs}
							title="Frequently asked questions"
							rightTitle="Common questions about staffing"
							showCallBox={false}
							imageSrc="/images/faq/faq.jpg"
							imageAlt="Professionals discussing a hiring plan"
						/>
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
