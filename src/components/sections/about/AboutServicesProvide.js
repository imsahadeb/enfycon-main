import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const services = [
	{
		id: "it-professional-staffing",
		title: "U.S. IT Staffing",
		icon: "fa-light fa-users",
		link: "/services/us-it-staffing",
		desc: "Recruit software, cloud, data, cybersecurity, infrastructure, and IT support professionals for teams across the United States.",
	},
	{
		id: "us-non-it-staffing",
		title: "U.S. Non-IT Staffing",
		icon: "fa-light fa-briefcase",
		link: "/services/us-non-it-staffing",
		desc: "Find administrative, HR, accounting, finance, customer support, operations, and skilled workforce talent.",
	},
	{
		id: "contract-temporary-staffing",
		title: "Contract & Temporary Staffing",
		icon: "fa-light fa-calendar",
		link: "/services/contract-temporary-staffing",
		desc: "Add short-term, project-based, seasonal, or contract-to-hire talent as your workload and staffing needs change.",
	},
	{
		id: "direct-hire-permanent-placement",
		title: "Direct Hire & Permanent Placement",
		icon: "fa-light fa-user-check",
		link: "/services/direct-hire-permanent-placement",
		desc: "Recruit full-time professionals for leadership, specialized, and hard-to-fill roles across technology and business teams.",
	},
];

const AboutServicesProvide = () => {
	return (
		<section className="tj-service-section service-4 section-gap bg-white">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-lg-8 text-center">
						<div className="sec-heading style-4">
							<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
								<i className="tji-box"></i>Staffing Services
							</span>
							<h2 className="sec-title title-anim">
								Our U.S. staffing services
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
									padding: "36px 30px",
									height: "100%",
									display: "flex",
									flexDirection: "column",
								}}
							>
								<div className="service-icon">
									<i className={service.icon}></i>
								</div>
								<div className="service-content" style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
									<h4 className="title" style={{ fontSize: "21px", fontWeight: "700", marginBottom: "14px" }}>
										<Link href={service.link}>{service.title}</Link>
									</h4>
									<p className="desc" style={{ fontSize: "15px", lineHeight: "1.65", color: "var(--tj-color-text-body)", marginBottom: "20px", flexGrow: 1 }}>
										{service.desc}
									</p>
									<div>
										<ButtonPrimary
											text={"Learn More"}
											url={service.link}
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
