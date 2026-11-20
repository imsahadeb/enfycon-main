"use client";

import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";

const OurLegacy = () => {
	return (
		<section className="alcalix-legacy-section section-gap">
			<div className="container">
				{/* Section Header */}
				<div className="row align-items-end legacy-header-row">
					<div className="col-lg-8 col-md-8">
						<div className="legacy-header-content">
							<span className="legacy-eyebrow wow fadeInUp" data-wow-delay=".1s">
								Our Legacy
							</span>
							<h2 className="legacy-title sec-title title-anim">
								U.S. Staffing Expertise &amp; Intelligent Systems
							</h2>
						</div>
					</div>
					<div className="col-lg-4 col-md-4 text-md-end mt-3 mt-md-0">
						<div className="legacy-btn-wrap wow fadeInUp" data-wow-delay=".3s">
							<Link href="/about" className="tj-primary-btn transparent-btn">
								<span className="btn-text">
									<span>Our Full Story</span>
								</span>
								<span className="btn-icon">
									<i className="tji-arrow-right-long"></i>
								</span>
							</Link>
						</div>
					</div>
				</div>

				{/* 3-Column Corporate Showcase Grid */}
				<div className="row g-4 align-items-stretch legacy-main-grid">
					{/* Left Column: IT Staffing & Global Hubs Framed Photo */}
					<div className="col-lg-4 col-md-6 legacy-col-media wow fadeInLeft" data-wow-delay=".2s">
						<div className="legacy-media-card">
							<div className="media-image-container">
								<Image
									src="/images/hero/it-stuffing.jpg"
									alt="Alcalix IT Staffing and Global Engineering"
									width={480}
									height={620}
									quality={85}
									className="media-card-img"
								/>
								<div className="media-gradient-overlay"></div>
							</div>

							<div className="media-dock-badge">
								<span className="dock-kicker">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
										<circle cx="12" cy="10" r="3"></circle>
									</svg>
									United States Delivery Footprint
								</span>
								<h3 className="dock-title">USA Nationwide Delivery</h3>
								<p className="dock-text">
									Dedicated engineering pods and technical staffing across US markets from our {siteConfig.address.city}, {siteConfig.address.stateFull} office.
								</p>
							</div>
						</div>
					</div>

					{/* Center Column: 4 Core Capability Cards */}
					<div className="col-lg-4 col-md-12 legacy-col-capabilities">
						<div className="capability-card-stack">
							{/* Card 1: IT Staffing */}
							<div className="legacy-capability-card wow fadeInUp" data-wow-delay=".2s">
								<div className="card-icon-wrap icon-it">
									<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
										<circle cx="9" cy="7" r="4"></circle>
										<path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
										<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
									</svg>
								</div>
								<div className="card-body-wrap">
									<h4 className="card-title">U.S. IT &amp; Non-IT Staffing</h4>
									<p className="card-desc">
										Contract, contract-to-hire, and dedicated technical teams for IT and non-IT roles across the United States.
									</p>
								</div>
							</div>

							{/* Card 2: Enterprise AI */}
							<div className="legacy-capability-card wow fadeInUp" data-wow-delay=".3s">
								<div className="card-icon-wrap icon-ai">
									<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
										<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
										<line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
										<path d="M9 12h6"></path>
										<path d="M12 9v6"></path>
									</svg>
								</div>
								<div className="card-body-wrap">
									<h4 className="card-title">Enterprise AI Solutions</h4>
									<p className="card-desc">
										Custom LLM pipelines, autonomous workflow agents, predictive intelligence, and secure model deployment.
									</p>
								</div>
							</div>

							{/* Card 3: Custom Product Development */}
							<div className="legacy-capability-card wow fadeInUp" data-wow-delay=".4s">
								<div className="card-icon-wrap icon-dev">
									<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<polyline points="16 18 22 12 16 6"></polyline>
										<polyline points="8 6 2 12 8 18"></polyline>
										<line x1="14" y1="4" x2="10" y2="20"></line>
									</svg>
								</div>
								<div className="card-body-wrap">
									<h4 className="card-title">Custom Product Development</h4>
									<p className="card-desc">
										Bespoke web platforms, cloud-native SaaS systems, and scalable microservices architectures engineered for growth.
									</p>
								</div>
							</div>

							{/* Card 4: Cybersecurity & Compliance */}
							<div className="legacy-capability-card wow fadeInUp" data-wow-delay=".5s">
								<div className="card-icon-wrap icon-sec">
									<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
										<path d="m9 12 2 2 4-4"></path>
									</svg>
								</div>
								<div className="card-body-wrap">
									<h4 className="card-title">Cybersecurity &amp; Compliance</h4>
									<p className="card-desc">
										Zero-trust architecture, automated vulnerability scanning, governance, and NIST/SOC2/HIPAA compliance posture.
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Right Column: Skilled Labour Workforce Framed Photo */}
					<div className="col-lg-4 col-md-6 legacy-col-media wow fadeInRight" data-wow-delay=".2s">
						<div className="legacy-media-card">
							<div className="media-image-container">
								<Image
									src="/images/hero/skilled-workforce.jpg"
									alt="Alcalix Skilled Labour Workforce"
									width={480}
									height={620}
									quality={85}
									className="media-card-img"
								/>
								<div className="media-gradient-overlay"></div>
							</div>

							<div className="media-dock-badge">
								<span className="dock-kicker">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
									</svg>
									Industrial &amp; Field Execution
								</span>
								<h3 className="dock-title">Skilled Labour Workforce</h3>
								<p className="dock-text">
									Certified technicians, CNC operators, and floor teams for manufacturing, warehousing, and logistics across heavy industry.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default OurLegacy;
