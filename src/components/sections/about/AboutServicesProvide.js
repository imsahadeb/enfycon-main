import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const services = [
	{
		id: "it-professional-staffing",
		title: "IT Professional Staffing",
		icon: "fa-light fa-users",
		desc: "Technology hiring solutions, domestic US staffing, and dedicated offshore squads engineered to match your tech stack with rapid placement.",
	},
	{
		id: "ai-allied-services",
		title: "AI & Allied Services",
		icon: "fa-light fa-microchip",
		desc: "Agentic solution architecture, AI-first platforms, and predictive business automation integrated securely with enterprise data.",
	},
	{
		id: "data-analytics",
		title: "Data & Analytics",
		icon: "fa-light fa-chart-line",
		desc: "Modern cloud data warehousing, ETL pipeline orchestration, predictive modeling, and executive business intelligence dashboards.",
	},
	{
		id: "cybersecurity-services",
		title: "Cybersecurity Services",
		icon: "fa-light fa-shield-halved",
		desc: "Security risk assessments, GRC consulting, regulatory adherence, and operational infrastructure hardening against emerging threats.",
	},
];

const AboutServicesProvide = () => {
	return (
		<section className="tj-service-section service-4 section-gap bg-white">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-lg-8 text-center">
						<div className="sec-heading">
							<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
								<i className="tji-box"></i>What Services We Provide
							</span>
							<h2 className="sec-title title-anim">
								Comprehensive Enterprise Capability Portfolio
							</h2>
						</div>
					</div>
				</div>

				<div className="row row-gap-4">
					{services.map((service, index) => (
						<div
							key={service.id}
							className="col-lg-6 col-md-6 wow fadeInUp"
							data-wow-delay={`${0.2 + index * 0.1}s`}
						>
							<div
								className="service-item style-4"
								style={{
									border: "1px solid rgba(0, 0, 0, 0.08)",
									borderRadius: "14px",
									padding: "36px 30px",
									height: "100%",
									display: "flex",
									flexDirection: "column",
								}}
							>
								<div
									className="service-icon"
									style={{
										width: "60px",
										height: "60px",
										borderRadius: "10px",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontSize: "24px",
										marginBottom: "24px",
									}}
								>
									<i className={service.icon}></i>
								</div>
								<div className="service-content" style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
									<h4 className="title" style={{ fontSize: "21px", fontWeight: "700", marginBottom: "14px" }}>
										<Link href={`/services/${service.id}`}>{service.title}</Link>
									</h4>
									<p className="desc" style={{ fontSize: "15px", lineHeight: "1.65", color: "var(--tj-color-text-body)", marginBottom: "20px", flexGrow: 1 }}>
										{service.desc}
									</p>
									<div>
										<ButtonPrimary
											text={"Learn More"}
											url={`/services/${service.id}`}
											isTextBtn={true}
										/>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default AboutServicesProvide;
