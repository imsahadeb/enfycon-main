import FaqItem2 from "@/components/shared/faq/FaqItem2";
import BootstrapWrapper from "@/components/shared/wrappers/BootstrapWrapper";
import siteConfig from "@/config/siteConfig";

const Faq3 = () => {
	const items = [
		{
			title: "What services does Alcalix Systems Inc. offer?",
			desc: "\tAlcalix Systems Inc. is an enterprise technology and talent partner specializing in AI-driven digital transformation. We craft intelligent ecosystems that help enterprises operate, scale, and innovate through advanced AI, modern web, and software engineering solutions. Our comprehensive services include Technology Hiring Solutions, AI-driven solutions, and end-to-end digital transformation across the United States.",
			initActive: true,
		},
		{
			title: "What is Alcalix's mission and vision?",
			desc: "\tOur mission is to enable enterprises to become intelligent, agile, and future-ready by delivering world-class technology, talent, and AI-driven solutions that solve real business challenges and accelerate digital transformation. We're dedicated to creating lasting value for clients, employees, partners, and communities, using technology responsibly to drive growth, trust, and positive impact in our rapidly evolving digital world.",
			initActive: false,
		},
		{
			title: "What makes Alcalix's work culture unique?",
			desc: "\tOur culture is built on five core pillars: People First & Well-Being (health, safety, and professional growth with fair labor practices), Integrity, Trust & Transparency (highest ethical standards with data privacy compliance), Excellence, Accountability & Quality (operational excellence with measurable outcomes), Diversity, Equity & Inclusion (celebrating diversity across all backgrounds), and Collaboration & Responsible Innovation (open collaboration for secure, future-ready solutions).",
			initActive: false,
		},
		{
			title: "What is Alcalix's track record and experience?",
			desc: "\tWith extensive experience in the technology industry, Alcalix has achieved a 98% client satisfaction rate. We operate across the United States and are on a mission to empower enterprises with agile technology and talent solutions. We believe people are the foundation, not just resources, emphasizing accountability, transparency, and long-term relationships.",
			initActive: false,
		},
		{
			title: "How do I get started with Alcalix?",
			desc: `\tGetting started is easy! Simply reach out to us through our contact form or send us an email at ${siteConfig.email}, and we'll schedule a consultation to discuss your technology needs and how we can best assist you. Our team keeps you informed throughout the entire process, ensuring quality control, transparency, and timely delivery aligned with your business objectives.`,
			initActive: false,
		},
	];
	return (
		<section className="tj-faq-section section-gap section-separator">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="sec-heading text-center">
							<span className="sub-title wow fadeInUp" data-wow-delay=".1s">
								<i className="tji-box"></i>Common Questions
							</span>
							<h2 className="sec-title title-anim">
								Need <span>Help?</span> Start Here...
							</h2>
						</div>
					</div>
					<div className="row justify-content-center">
						<div className="col-lg-8">
							<BootstrapWrapper>
								<div className="accordion tj-faq pt-0" id="faqTwo">
									{items?.length
										? items?.map((item, idx) => (
											<FaqItem2 key={idx} item={item} idx={idx} />
										))
										: ""}
								</div>
							</BootstrapWrapper>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Faq3;
