import React from "react";
import Image from "next/image";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import siteConfig from "@/config/siteConfig";

const AboutCompanyLocation = () => {
	return (
		<section className="tj-location-section section-gap bg-light">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-12 text-center">
						<div className="sec-heading mb-5">
							<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
								<i className="tji-location-3"></i>Our office
							</span>
							<h2 className="sec-title title-anim">
								Our office
							</h2>
						</div>
					</div>
				</div>

				<div className="row justify-content-center">
					<div className="col-lg-10 col-xl-9">
						<div
							className="location-card wow fadeInUp"
							data-wow-delay=".3s"
							style={{
								backgroundColor: "#ffffff",
								borderRadius: "16px",
								overflow: "hidden",
								boxShadow: "0 10px 30px rgba(0, 0, 0, 0.06)",
								border: "1px solid rgba(0, 0, 0, 0.06)",
							}}
						>
							<div className="row g-0 align-items-center">
								<div className="col-md-5">
									<div
										className="location-image"
										style={{
											height: "100%",
											minHeight: "320px",
											position: "relative",
											overflow: "hidden",
										}}
									>
										<Image
											src="/images/locations/texas.png"
							alt="Alcalix Systems Inc. office"
											fill
											style={{ objectFit: "cover" }}
										/>
									</div>
								</div>
								<div className="col-md-7">
									<div className="location-content p-4 p-lg-5">
										<span
											style={{
												display: "inline-block",
												background: "rgba(224, 56, 79, 0.1)",
												color: "var(--tj-color-theme-primary)",
												fontSize: "12px",
												fontWeight: "700",
												letterSpacing: "0.08em",
												textTransform: "uppercase",
												padding: "4px 10px",
												borderRadius: "6px",
												marginBottom: "16px",
											}}
										>
											Office address
										</span>
										<h3 className="location-title mb-3" style={{ fontSize: "24px", fontWeight: "700" }}>
											{siteConfig.address.cityState}
										</h3>
										<div className="location-info mb-4">
											<p className="address mb-2" style={{ display: "flex", gap: "10px", alignItems: "flex-start", color: "var(--tj-color-text-body)" }}>
												<i className="tji-location-3" style={{ color: "var(--tj-color-theme-primary)", marginTop: "4px" }}></i>
												<span>{siteConfig.address.full}</span>
											</p>
											<p className="contact-link mb-0" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
												<i className="tji-envelop" style={{ color: "var(--tj-color-theme-primary)" }}></i>
												<span>Email:</span>
												<Link href={`mailto:${siteConfig.email}`} style={{ color: "var(--tj-color-text-body)", textDecoration: "none" }}>
													{siteConfig.email}
												</Link>
											</p>
										</div>
										<div>
										<ButtonPrimary text={"Contact our office"} url={"/contact-us"} />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutCompanyLocation;
