import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Image from "next/image";
import siteConfig from "@/config/siteConfig";

const AboutWhoWeAre = ({ homepage = false }) => {
	return (
		<section className={`tj-about-section-2 section-gap${homepage ? " homepage-who-we-are" : ""}`}>
			<div className="container">
				<div className="row align-items-center">
					<div className="col-xl-6 col-lg-6 order-lg-1 order-2">
						<div
							className="about-img-area style-2 wow fadeInLeft"
							data-wow-delay=".3s"
						>
							<div className={`about-img overflow-hidden${homepage ? " homepage-who-we-are__image-frame" : ""}`}>
								<Image
									src={homepage ? "/images/us-staffing/it-proffessional.jpg" : "/images/us-staffing/non-it.jpg"}
									alt={homepage ? "Technology professionals working together at a computer" : "Skilled workers coordinating at an industrial worksite"}
									{...(homepage
										? { fill: true, sizes: "(max-width: 991px) 100vw, 50vw", style: { objectFit: "cover", objectPosition: "center 35%" } }
										: { width: 591, height: 639, style: { width: "100%", height: "auto", borderRadius: "12px" } })}
								/>
							</div>
						</div>
					</div>

					<div className="col-xl-6 col-lg-6 order-lg-2 order-1">
						<div className="about-content-area ps-xl-4 ps-lg-3">
							<div className="sec-heading style-3">
								<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
									<i className="tji-box"></i>Who We Are
								</span>
								<h2 className="sec-title">
									A staffing partner built around people and the work they do.
								</h2>
							</div>
							<div className="desc wow fadeInUp" data-wow-delay=".3s">
								<p>
									{homepage
										? `${siteConfig.company.name} is a U.S.-focused staffing partner for employers building dependable teams across technology, business, and operations.`
										: `${siteConfig.company.name} is a U.S. staffing company based in ${siteConfig.address.city}, ${siteConfig.address.stateFull}. We help employers find IT and non-IT professionals for the work their teams need to get done.`}
								</p>
								<p>
									{homepage
										? "Our searches span IT and non-IT roles—from software, cloud, and data professionals to administrative, finance, customer support, operations, and skilled labor talent."
										: "We start by understanding the role, team, location, and timing. Then we source and screen candidates against the experience you need, supporting contract, temporary, contract-to-hire, and direct-hire searches across the United States."}
								</p>
								{homepage && (
									<p>
										We learn the role requirements, location, schedule, and timing first, then shape sourcing and screening around the people your team needs. Choose contract, temporary, contract-to-hire, or direct-hire support.
									</p>
								)}
							</div>
							<div className="about-btn-area wow fadeInUp" data-wow-delay=".4s">
								<ButtonPrimary text={homepage ? "Meet Alcalix" : "Contact Our Team"} url={homepage ? "/about" : "/contact-us"} />
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutWhoWeAre;
