import { hiringModels } from "@/data/excelAt";

const WhatWeExcelAt = () => {
	return (
		<section className="alcalix-excel-section hiring-model-section section-gap" aria-labelledby="hiring-model-title">
			<div className="container">
				<div className="hiring-model-header">
					<span className="excel-eyebrow wow fadeInUp" data-wow-delay=".1s">
						Flexible Hiring Models
					</span>
					<h2 id="hiring-model-title" className="excel-sec-title sec-title">
						Hiring options shaped around your workforce plan.
					</h2>
					<p className="hiring-model-intro">
						Choose the engagement that matches your role, timeline, and hiring goals.
					</p>
				</div>

				<ul className="hiring-model-list">
					{hiringModels.map((model, index) => (
						<li
							className="hiring-model-item wow fadeInUp"
							data-wow-delay={`${0.1 + (index % 2) * 0.1}s`}
							key={model.id}
						>
							<span className="hiring-model-bullet" aria-hidden="true" />
							<div>
								<h3>{model.title}</h3>
								<p>{model.description}</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

export default WhatWeExcelAt;
