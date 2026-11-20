"use client";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";

const ContactHeroHub = ({ onSelectPath }) => {
	const handlePathClick = (e, pathName) => {
		if (onSelectPath) {
			e.preventDefault();
			onSelectPath(pathName);
		}
	};

	return (
		<section className="alcalix-contact-hero">
			<div className="container">
				<div className="row align-items-center g-5">
					{/* Left Column: Direct Introduction & Single Address */}
					<div className="col-lg-6 col-xl-7">
						<div className="hero-left-content">
							<h1 className="hero-main-title">Contact us</h1>
							<p className="hero-main-desc">
								{siteConfig.company.name} is an enterprise talent, consulting, and AI systems company that delivers mission-critical business outcomes across the United States. Contact us to hire for a role, build a dedicated engineering team, own an outcome, or plan your AI roadmap. Reach us by email at {siteConfig.email} or at our USA office in {siteConfig.address.city}, {siteConfig.address.stateFull}.
							</p>

							<div className="hero-contact-anchors">
								<div className="hero-anchor-item">
									<span className="anchor-icon" aria-hidden="true">
										<i className="fa-solid fa-envelope"></i>
									</span>
									<span>
										Email us direct at{" "}
										<Link href={`mailto:${siteConfig.email}`} className="anchor-link">
											<strong>{siteConfig.email}</strong>
										</Link>
									</span>
								</div>
								<div className="hero-anchor-item">
									<span className="anchor-icon" aria-hidden="true">
										<i className="fa-solid fa-location-dot"></i>
									</span>
									<span>
										USA Office:{" "}
										<strong>{siteConfig.company.name}, {siteConfig.address.fullWithoutCountry}</strong>
									</span>
								</div>
							</div>
						</div>
					</div>

					{/* Right Column: 3 Interactive Action Path Cards */}
					<div className="col-lg-6 col-xl-5">
						<div className="hero-path-cards-wrapper">
							<div className="path-action-card">
								<div className="path-card-info">
									<div className="path-card-icon" aria-hidden="true">
										<i className="fa-solid fa-user-check"></i>
									</div>
									<div className="path-card-text">
										<h3 className="path-title">Hire talent</h3>
										<p className="path-desc">
											Contract, contract-to-hire, direct hire, or a dedicated technical team.
										</p>
									</div>
								</div>
								<a
									href="#hq"
									onClick={(e) => handlePathClick(e, "Hire Talent")}
									className="path-cta-btn"
								>
									Get started
								</a>
							</div>

							<div className="path-action-card">
								<div className="path-card-info">
									<div className="path-card-icon" aria-hidden="true">
										<i className="fa-solid fa-laptop-code"></i>
									</div>
									<div className="path-card-text">
										<h3 className="path-title">Build a solution</h3>
										<p className="path-desc">
											Applications, cloud, data, and modern engineering, built by our consulting squads.
										</p>
									</div>
								</div>
								<a
									href="#hq"
									onClick={(e) => handlePathClick(e, "Build a Solution")}
									className="path-cta-btn"
								>
									Get started
								</a>
							</div>

							<div className="path-action-card">
								<div className="path-card-info">
									<div className="path-card-icon" aria-hidden="true">
										<i className="fa-solid fa-microchip"></i>
									</div>
									<div className="path-card-text">
										<h3 className="path-title">Put AI to work</h3>
										<p className="path-desc">
											Specialized AI talent, dedicated AI pods, or production agentic platforms.
										</p>
									</div>
								</div>
								<a
									href="#hq"
									onClick={(e) => handlePathClick(e, "Put AI to Work")}
									className="path-cta-btn"
								>
									Get started
								</a>
							</div>

							<div className="hero-careers-note">
								<span>Looking for a job?</span>
								<Link href="/careers" className="careers-link">
									Browse open roles ➔
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ContactHeroHub;
