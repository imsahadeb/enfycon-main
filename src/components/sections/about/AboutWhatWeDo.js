import React from "react";

const pillars = [
	{
		id: 1,
		title: "Understand the role",
		icon: "fa-light fa-clipboard-list-check",
		desc: "We align on responsibilities, required experience, location, schedule, and the hiring timeline before a search begins.",
	},
	{
		id: 2,
		title: "Find relevant candidates",
		icon: "fa-light fa-users",
		desc: "We source and screen people against the role criteria, so your team can review candidates with relevant skills and experience.",
	},
	{
		id: 3,
		title: "Support your hiring process",
		icon: "fa-light fa-handshake",
		desc: "We coordinate candidate communication and interview steps for contract, temporary, contract-to-hire, and permanent searches.",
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
								People-first recruiting for U.S. teams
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
									padding: "40px 30px",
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
