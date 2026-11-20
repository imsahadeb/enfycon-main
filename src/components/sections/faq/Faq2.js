import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import FaqItem from "@/components/shared/faq/FaqItem";
import BootstrapWrapper from "@/components/shared/wrappers/BootstrapWrapper";
import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";

const Faq2 = ({
	data = [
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
			desc: "\tGetting started is easy! Simply reach out to us through our contact form or send us an email at office@alcalix.com, and we'll schedule a consultation to discuss your technology needs and how we can best assist you. Our team keeps you informed throughout the entire process, ensuring quality control, transparency, and timely delivery aligned with your business objectives.",
			initActive: false,
		},
	],
	title = "Need Help? Start Here...",
	desc = (
		<>
			We stay ahead of curve, leveraging <br /> cutting-edge are technologies
			and <br /> strategies to competitive
		</>
	),
	type = 1,
	callBoxText = "Contact Us",
	contactLink,
	contactText = typeof siteConfig.email === "string" ? siteConfig.email : (siteConfig.email?.display || "office@alcalix.com"),
	rightTitle,
	showCallBox = true,
}) => {
	const items = data;
	const emailAddress = typeof siteConfig.email === "string" ? siteConfig.email : (siteConfig.email?.address || "office@alcalix.com");
	return (
		<section
			className={`tj-faq-section section-gap  ${type === 3 || type === 4 ? "" : "tj-arrange-container-2"
				}`}
		>
			<div className="container">
				<div className="row justify-content-between">
					{type === 3 ? (
						<div className="col-lg-4">
							<div className="content-wrap">
								<div className="sec-heading">
									<span className="sub-title wow fadeInUp" data-wow-delay=".3s">
										<i className="tji-box"></i>Common Questions
									</span>
									<h2 className="sec-title title-anim">
										{title}
									</h2>
								</div>
								<p className="desc wow fadeInUp" data-wow-delay=".6s">
									{desc}
								</p>
								<div className="wow fadeInUp" data-wow-delay=".8s">
									<ButtonPrimary text={"Request a Call"} url={"/contact-us"} />
								</div>
							</div>
						</div>
					) : (
						<div className="col-lg-6">
							<div
								className={`faq-img-area ${type === 3 ? "" : "tj-arrange-item-2"
									}`}
							>
								<div className="faq-img overflow-hidden">
									<Image
										src="/images/faq/faq.jpg"
										alt=""
										width={585}
										height={629}
									/>
									<h2 className={`title ${type === 4 ? "title-anim" : ""}`}>
										{title}
									</h2>
								</div>
								{showCallBox && (
									<div className="box-area ">
										<div className="call-box">
											<h4 className="title">
												<Link href="/contact-us" className="text-white text-decoration-none">
													{callBoxText}
												</Link>
											</h4>
											<span className="call-icon">
												<i className="tji-envelop"></i>
											</span>
											{contactLink ? (
												<Link className="number" href={contactLink}>
													<span>{contactText}</span>
												</Link>
											) : (
												<Link
													className="number"
													href={`mailto:${emailAddress}`}
												>
													<span>{contactText}</span>
												</Link>
											)}
										</div>
									</div>
								)}
							</div>
						</div>
					)}

					<div className={`col-lg-${type === 3 ? "8" : "6"}`}>
						<BootstrapWrapper>
							{rightTitle && (
								<div className="sec-heading mb-4">
									<h3 className="section-title">{rightTitle}</h3>
								</div>
							)}
							<div
								className={`accordion tj-faq ${type === 2 || type === 4 ? "style-2" : ""
									} ${type === 3 || type === 4 ? "" : "tj-arrange-item-2"}`}
								id="faqOne"
							>
								{items?.length
									? items?.map((item, idx) => (
										<FaqItem key={idx} item={item} idx={idx} />
									))
									: ""}
							</div>
						</BootstrapWrapper>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Faq2;
