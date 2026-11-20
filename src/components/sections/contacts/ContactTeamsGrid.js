"use client";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";

const routingCards = [
	{
		title: "Office location",
		description:
			`Alcalix office is located in ${siteConfig.address.city}, ${siteConfig.address.stateFull}, serving enterprise clients across the United States.`,
		linkText: "View office details ➔",
		url: "#hq",
		isAnchor: true,
	},
	{
		title: "General questions",
		description:
			"Questions about staffing, recruiting, an upcoming RFP, or solution scope? Let us know how we can help and our team will get back to you right away.",
		linkText: "Submit a question ➔",
		url: "#hq",
		isAnchor: true,
	},
	{
		title: "Consulting",
		description:
			"Scope a project or program with our consulting team: custom teams and managed delivery that execute the outcome, not just advise on it.",
		linkText: "Talk to consulting ➔",
		url: `mailto:${siteConfig.email}`,
		isAnchor: false,
	},
	{
		title: "AI services",
		description:
			"AI engineers and practitioners on your team, dedicated AI squads, and production agentic systems built and run by Alcalix AI Labs.",
		linkText: "Explore AI services ➔",
		url: "/services/ai-allied-services",
		isAnchor: false,
	},
	{
		title: "Industries we serve",
		description:
			"We bring staffing and solutions experience to 10+ industries across the United States, with teams who speak the language of yours.",
		linkText: "Find your industry ➔",
		url: "/industries",
		isAnchor: false,
	},
	{
		title: "Join our team",
		description:
			"Apply for a career at Alcalix: technical recruiting, enterprise account management, AI research, cloud architecture, and more.",
		linkText: "Apply now ➔",
		url: "/careers",
		isAnchor: false,
	},
];

const ContactTeamsGrid = () => {
	return (
		<section className="alcalix-teams-section section-gap">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-lg-8 text-center">
						<span className="section-eyebrow">Other ways to connect</span>
						<h2 className="section-main-title">
							Which team do you <span className="accent-text">need to reach?</span>
						</h2>
						<p className="section-subtitle">
							Hiring is one path in. The same company places specialized talent, delivers bespoke consulting & AI implementations, and supports enterprise inquiries. Start with the team closest to your need.
						</p>
					</div>
				</div>

				<div className="row g-4 mt-2">
					{routingCards.map((card, idx) => (
						<div key={idx} className="col-lg-4 col-md-6 col-12">
							<div className="team-routing-card">
								<div className="card-top">
									<h3 className="routing-card-title">{card.title}</h3>
									<p className="routing-card-desc">{card.description}</p>
								</div>
								{card.isAnchor ? (
									<a href={card.url} className="routing-card-link">
										{card.linkText}
									</a>
								) : (
									<Link href={card.url} className="routing-card-link">
										{card.linkText}
									</Link>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ContactTeamsGrid;
