import React from "react";

const pillars = [
	{
		id: 1,
		title: "Enterprise IT Staffing",
		icon: "fa-light fa-laptop-code",
		desc: "Rapidly source, screen, and deploy pre-vetted senior software engineers, cloud architects, cybersecurity specialists, and dedicated technical pods across US and global markets.",
	},
	{
		id: 2,
		title: "Enterprise AI Solutions",
		icon: "fa-light fa-brain",
		desc: "Design and integrate autonomous AI agents, automated decision pipelines, and secure enterprise integration built for real-world operational efficiency and measurable impact.",
	},
	{
		id: 3,
		title: "Skilled Industrial Workforce",
		icon: "fa-light fa-industry",
		desc: "Supply verified operators, technicians, and floor teams across manufacturing, warehousing, construction, and global logistics sectors on demand.",
	},
];

const AboutWhatWeDo = () => {
	return (
		<section className="tj-choose-section section-gap bg-light">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-lg-8 text-center">
						<div className="sec-heading style-4">
							<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
								<i className="tji-box"></i>What We Do
							</span>
							<h2 className="sec-title title-anim">
								Three Core Pillars Powering Modern Enterprise Operations
							</h2>
						</div>
					</div>
				</div>

				<div className="row row-gap-4">
					{pillars.map((pillar, index) => (
						<div
							key={pillar.id}
							className="col-lg-4 col-md-6 wow fadeInUp"
							data-wow-delay={`${0.2 + index * 0.15}s`}
						>
							<div
								className="choose-box"
								style={{
									boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
									border: "1px solid rgba(0, 0, 0, 0.06)",
									borderRadius: "12px",
									padding: "40px 30px",
									backgroundColor: "#ffffff",
									height: "100%",
								}}
							>
								<div className="choose-content">
									<div
										className="choose-icon"
										style={{
											fontSize: "36px",
											color: "var(--tj-color-theme-primary)",
											marginBottom: "24px",
										}}
									>
										<i className={pillar.icon}></i>
									</div>
									<h4 className="title" style={{ fontSize: "20px", fontWeight: "700", marginBottom: "14px" }}>
										{pillar.title}
									</h4>
									<p className="desc" style={{ fontSize: "15px", lineHeight: "1.65", color: "var(--tj-color-text-body)" }}>
										{pillar.desc}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default AboutWhatWeDo;
