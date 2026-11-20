import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Image from "next/image";
import siteConfig from "@/config/siteConfig";

const AboutWhoWeAre = () => {
	return (
		<section className="tj-about-section-2 section-gap">
			<div className="container">
				<div className="row align-items-center">
					<div className="col-xl-6 col-lg-6 order-lg-1 order-2">
						<div
							className="about-img-area style-2 wow fadeInLeft"
							data-wow-delay=".3s"
						>
							<div className="about-img overflow-hidden">
								<Image
									src="/images/about/about-us.jpg"
									alt="Alcalix Systems Inc."
									width={591}
									height={639}
									style={{ width: "100%", height: "auto", borderRadius: "12px" }}
								/>
							</div>
							<div className="box-area">
								<div className="progress-box wow fadeInUp" data-wow-delay=".3s">
									<h4 className="title">Enterprise Metrics</h4>
									<ul className="tj-progress-list">
										<li>
											<h6 className="tj-progress-title">Client Retention</h6>
											<div className="tj-progress">
												<span className="tj-progress-percent">98%</span>
												<div
													className="tj-progress-bar"
													data-percent="98"
												></div>
											</div>
										</li>
										<li>
											<h6 className="tj-progress-title">Pre-Vetted Talent</h6>
											<div className="tj-progress">
												<span className="tj-progress-percent">100%</span>
												<div
													className="tj-progress-bar"
													data-percent="100"
												></div>
											</div>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>

					<div className="col-xl-6 col-lg-6 order-lg-2 order-1">
						<div className="about-content-area ps-xl-4 ps-lg-3">
							<div className="sec-heading style-3">
								<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
									<i className="tji-box"></i>Who We Are
								</span>
								<h2 className="sec-title title-anim">
									A Trusted Modern Enterprise Technology &amp; Staffing Partner
								</h2>
							</div>
							<div className="desc wow fadeInUp" data-wow-delay=".3s">
								<p>
									{siteConfig.company.name} is an American enterprise workforce and technology solutions provider located in {siteConfig.address.city}, {siteConfig.address.stateFull}. We operate across the United States, delivering rapid access to pre-vetted senior technical talent, specialized industrial workforce teams, and enterprise AI systems.
								</p>
								<p>
									Free from unnecessary corporate bureaucracy and traditional agency friction, our model is grounded in agility, transparent communication, and long-term partnership. We align directly with client milestones, timelines, and business outcomes.
								</p>
							</div>
							<div className="about-btn-area wow fadeInUp" data-wow-delay=".4s">
								<ButtonPrimary text={"Contact Our Team"} url={"/contact-us"} />
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutWhoWeAre;
