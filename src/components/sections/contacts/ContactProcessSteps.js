"use client";
import Image from "next/image";

const steps = [
	{
		number: "01",
		title: "Pick a path and tell us what you need",
		description:
			"Hire for a role, scope a project or program, or explore what Alcalix can do. A few lines about the role, team, or outcome, the headcount, the location, and the timeline is enough to start.",
	},
	{
		number: "02",
		title: "The right team gets back to you",
		description:
			"Your note routes to the people closest to the work: a staffing lead in your technical discipline, or our consulting and AI specialists for scoped delivery. You talk to someone who knows your market, not a national queue.",
	},
	{
		number: "03",
		title: "We scope it together, then get to work",
		description:
			"Skills, budget, start date, and what good looks like on your team. From there we place the consultant, build the team, or own the outcome, and you can change the mix as the work changes.",
	},
];

const ContactProcessSteps = () => {
	return (
		<section className="alcalix-steps-section section-gap">
			<div className="container">
				<div className="row justify-content-center mb-5">
					<div className="col-lg-8 text-center">
						<span className="section-eyebrow">WHAT TO EXPECT</span>
						<h2 className="section-main-title">
							What happens after <span className="accent-text">you reach out?</span>
						</h2>
						<p className="section-subtitle">
							One form, one phone number, and a team that already knows the technical domain you operate in.
						</p>
					</div>
				</div>

				<div className="row align-items-center g-5">
					{/* Left Column: 3 Numbered Steps */}
					<div className="col-lg-6">
						<div className="steps-list">
							{steps.map((step, idx) => (
								<div key={idx} className="step-item">
									<div className="step-num">{step.number}</div>
									<div className="step-body">
										<h3 className="step-title">{step.title}</h3>
										<p className="step-desc">{step.description}</p>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Right Column: Authentic Team Photography */}
					<div className="col-lg-6">
						<div className="step-image-wrap">
							<div className="step-image-inner">
								<img
									src="/images/about/about-us.jpg"
									alt="Alcalix Technical & Consulting Team"
									className="img-fluid rounded-4 shadow-sm"
								/>
								<div className="step-image-badge">
									<i className="fa-solid fa-users me-2"></i>
									<span>One company • Executive HQ in Southlake, TX • 10+ Industries</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ContactProcessSteps;
