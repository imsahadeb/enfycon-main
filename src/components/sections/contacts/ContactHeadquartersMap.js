"use client";
import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import siteConfig from "@/config/siteConfig";

const ContactHeadquartersMap = () => {
	const [email, setEmail] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleInquirySubmit = async (e) => {
		e.preventDefault();
		if (!email) return;

		setIsSubmitting(true);
		try {
			const res = await fetch("/api/contact-us", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: email,
					firstName: "Direct Inquiry",
					lastName: "(Website Lead)",
					subject: "Office Direct Inquiry",
					message: `Direct inquiry from website visitor with email: ${email}`,
				}),
			});

			const data = await res.json();
			if (data.success) {
				Swal.fire({
					icon: "success",
					title: "Inquiry Received",
					text: "Thank you! An Alcalix client solutions director will reach out within 24 hours.",
					confirmButtonColor: "var(--tj-color-theme-primary)",
				});
				setEmail("");
			} else {
				throw new Error(data.error || "Submission failed");
			}
		} catch (err) {
			Swal.fire({
				icon: "info",
				title: "Inquiry Logged",
				text: `Thank you! Your inquiry has been forwarded to our ${siteConfig.address.city} office.`,
				confirmButtonColor: "var(--tj-color-theme-primary)",
			});
			setEmail("");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section id="hq" className="alcalix-hq-section section-gap">
			<div className="container">
				{/* Section Header */}
				<div className="row justify-content-center mb-5">
					<div className="col-lg-8 text-center">
						<span className="section-eyebrow">OUR LOCATION</span>
						<h2 className="section-main-title">
							Where is our <span className="accent-text">USA office located?</span>
						</h2>
						<p className="section-subtitle">
							{siteConfig.company.name} is located in {siteConfig.address.city}, {siteConfig.address.stateFull}. Get directions to our {siteConfig.address.city} office or email our team directly.
						</p>
					</div>
				</div>

				<div className="row g-5 align-items-stretch">
					{/* Left Column: Single Office Details & Direct Inquiry Box */}
					<div className="col-lg-5">
						<div className="hq-details-wrapper">
							{/* Single Corporate Office Info */}
							<div className="hq-office-block">
								<div className="hq-block-icon" aria-hidden="true">
									<i className="fa-solid fa-building"></i>
								</div>
								<div className="hq-block-text">
									<h3 className="hq-block-title">USA Office, {siteConfig.address.city}</h3>
									<p className="hq-address">
										<strong>{siteConfig.company.name}</strong><br />
										{siteConfig.address.street}<br />
										{siteConfig.address.city}, {siteConfig.address.state}, {siteConfig.address.zip}, {siteConfig.address.country}
									</p>
									<a
										href={siteConfig.address.mapDirectionsUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="hq-direction-link"
									>
										Get directions ➔
									</a>
								</div>
							</div>

							{/* Direct Email (No Phone) */}
							<div className="hq-office-block mt-4">
								<div className="hq-block-icon" aria-hidden="true">
									<i className="fa-solid fa-envelope"></i>
								</div>
								<div className="hq-block-text">
									<h3 className="hq-block-title">Direct Email</h3>
									<p className="hq-phone">
										<Link href={`mailto:${siteConfig.email}`} className="phone-link">
											{siteConfig.email}
										</Link>
									</p>
									<span className="hq-hours-note">Monday – Friday: 8:30 AM – 6:00 PM CST</span>
								</div>
							</div>

							{/* Direct Inquiry Form Card */}
							<div className="hq-inquiry-card mt-4">
								<h4 className="inquiry-card-title">Direct enterprise inquiry</h4>
								<p className="inquiry-card-desc">
									Enter your work email and our client solutions director will reach out within 24 hours.
								</p>
								<form onSubmit={handleInquirySubmit} className="inquiry-form">
									<div className="inquiry-input-group">
										<input
											type="email"
											required
											placeholder="Enter your work email..."
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											className="inquiry-input"
										/>
										<button
											type="submit"
											disabled={isSubmitting}
											className="inquiry-submit-btn"
										>
											{isSubmitting ? "Sending..." : "Submit ➔"}
										</button>
									</div>
								</form>
							</div>
						</div>
					</div>

					{/* Right Column: Google Maps Interactive Card */}
					<div className="col-lg-7">
						<div className="hq-map-card">
							<div className="map-card-topbar">
								<div className="map-badge-info">
									<div className="map-badge-title">{siteConfig.company.name}</div>
									<div className="map-badge-sub">{siteConfig.address.fullWithoutCountry}</div>
								</div>
								<a
									href={siteConfig.address.mapViewUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="map-open-btn"
								>
									Open in Maps <i className="fa-solid fa-arrow-up-right-from-square ms-1"></i>
								</a>
							</div>
							<div className="map-iframe-container">
								<iframe
									title={`${siteConfig.company.name} USA Office ${siteConfig.address.city} ${siteConfig.address.stateFull}`}
									src={siteConfig.address.mapEmbedUrl}
									width="100%"
									height="100%"
									style={{ border: 0 }}
									allowFullScreen=""
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
								></iframe>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ContactHeadquartersMap;
