const staffingSteps = [
	{
		title: "Get started",
		description: "Tell us about your team, role, and hiring goals.",
	},
	{
		title: "Discover",
		description: "We align on skills, scope, location, and timing.",
	},
	{
		title: "Source & screen",
		description: "We find and qualify U.S.-based candidates for the role.",
	},
	{
		title: "Present",
		description: "Review a focused shortlist with relevant experience.",
	},
	{
		title: "Assess & hire",
		description: "Meet candidates and choose the right fit for your team.",
	},
	{
		title: "Onboard",
		description: "Coordinate the start so your new hire can contribute smoothly.",
	},
	{
		title: "Check in",
		description: "We follow up with you and your new team member.",
	},
	{
		title: "Continue the partnership",
		description: "Stay connected as your staffing needs evolve.",
	},
];

const homeStaffingSteps = [
	{ title: "Define the role", description: "Share your hiring needs, role requirements, and preferred hiring model." },
	{ title: "Source talent", description: "We find and screen professionals against the experience you need." },
	{ title: "Meet candidates", description: "Review relevant candidates and coordinate the next steps." },
	{ title: "Start strong", description: "Welcome your selected hire with clear start planning." },
];


const USStaffingProcess = ({ id = "us-staffing-process", compact = false }) => {
	const steps = compact ? homeStaffingSteps : staffingSteps;
	return (
	<section className={`us-staffing-process section-gap ${compact ? "us-staffing-process--compact" : ""}`} aria-labelledby={`${id}-title`}>
		<div className="container">
			<div className="us-staffing-process__heading">
				<span className="us-staffing-process__eyebrow">Getting started</span>
				<h2 id={`${id}-title`}>{compact ? "A clear path from role to hire." : "From first conversation to first day."}</h2>
				<p>{compact ? "Four straightforward steps for U.S. IT, non-IT, and skilled workforce hiring." : "A clear U.S. staffing process for IT and non-IT roles."}</p>
			</div>

			<div className="us-staffing-process__route">
				{!compact && <>
				<svg className="us-staffing-process__track us-staffing-process__track--desktop" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
					<defs>
						<marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
							<path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
						</marker>
					</defs>
					<path className="us-staffing-process__loop" d="M95 78 H905 Q955 78 955 128 V312 Q955 362 905 362 H95 Q45 362 45 312 V128 Q45 78 95 78Z" />
					<path className="us-staffing-process__direction us-staffing-process__direction--top-one" d="M275 78 H355" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--top-two" d="M500 78 H580" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--top-three" d="M725 78 H805" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--right" d="M955 190 V250" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--bottom-one" d="M805 362 H725" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--bottom-two" d="M580 362 H500" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--bottom-three" d="M355 362 H275" markerEnd={`url(#${id}-arrow)`} />
					<path className="us-staffing-process__direction us-staffing-process__direction--left" d="M45 250 V190" markerEnd={`url(#${id}-arrow)`} />
				</svg>
				<svg className="us-staffing-process__track us-staffing-process__track--mobile" viewBox="0 0 400 880" preserveAspectRatio="none" aria-hidden="true">
					<defs>
						<marker id={`${id}-mobile-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
							<path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
						</marker>
					</defs>
					<path className="us-staffing-process__loop" d="M90 50 H310 Q355 50 355 95 V705 Q355 750 310 750 H90 Q45 750 45 705 V95 Q45 50 90 50Z" />
					<path className="us-staffing-process__direction" d="M90 50 H145" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M355 150 V205" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M355 360 V415" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M355 570 V625" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M145 750 H90" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M45 625 V570" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M45 415 V360" markerEnd={`url(#${id}-mobile-arrow)`} />
					<path className="us-staffing-process__direction" d="M45 205 V150" markerEnd={`url(#${id}-mobile-arrow)`} />
				</svg>
					</>}
				<ol className={`us-staffing-process__steps ${compact ? "us-staffing-process__steps--compact" : ""}`}>
					{steps.map((step, index) => (
						<li className="us-staffing-process__step" key={step.title}>
							<span className="us-staffing-process__number">{String(index + 1).padStart(2, "0")}</span>
							<div className="us-staffing-process__copy">
								<h3>{step.title}</h3>
								<p>{step.description}</p>
							</div>
						</li>
					))}
				</ol>
			</div>

			{!compact && <p className="us-staffing-process__scope">We help U.S. teams find the people they need.</p>}
		</div>
	</section>
);
};

export default USStaffingProcess;
