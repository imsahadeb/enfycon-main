"use client";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

import Link from "next/link";
import Swal from "sweetalert2";
import siteConfig from "@/config/siteConfig";

const Contact2 = () => {
	const [phone, setPhone] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);


	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);

		const formData = new FormData(e.target);
		const data = {
			firstName: formData.get("cfName2"),
			lastName: "",
			email: formData.get("cfEmail2"),
			mobile: phone,
			subject: formData.get("cfSubject2"),
			message: formData.get("cfMessage2"),
		};

		try {
			const response = await fetch("/api/contact-us", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			const result = await response.json();

			if (result.success) {
				Swal.fire({
					icon: "success",
					title: "Message Sent!",
					text: result.message,
					confirmButtonColor: "var(--tj-color-theme-primary)",
				});
				e.target.reset();
				setPhone("");

			} else {
				throw new Error(result.error || "Something went wrong");
			}
		} catch (error) {
			Swal.fire({
				icon: "error",
				title: "Oops...",
				text: error.message,
				confirmButtonColor: "var(--tj-color-theme-primary)",
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className="tj-contact-section section-gap contact-blue">
			<div className="container">
				<div className="row">
					<div className="col-lg-6">
						<div className="global-map wow fadeInUp" data-wow-delay=".3s">
							<div className="global-map-img">
								<img src="/images/bg/map.svg" alt="Image" />
								<div className="location-indicator loc-1">
									<div className="location-tooltip">
										<span>USA Office:</span>
										<p>{siteConfig.address.full}</p>
										<Link href={`mailto:${siteConfig.email}`}>
											E: {siteConfig.email}
										</Link>
									</div>
									<span className="hq-text">USA</span>
								</div>
							</div>
						</div>
					</div>
					<div className="col-lg-6">
						<div
							className="contact-form style-2 wow fadeInUp"
							data-wow-delay=".4s"
						>
							<div className="sec-heading">
								<span className="sub-title text-white">
									<i className="tji-box"></i>Get in Touch
								</span>
								<h2 className="sec-title title-anim">
									Drop Us a <span>Line.</span>
								</h2>
							</div>
							<form id="contact-form-2" onSubmit={handleSubmit}>
								<div className="row wow fadeInUp" data-wow-delay=".5s">
									<div className="col-sm-6">
										<div className="form-input">
											<input
												type="text"
												name="cfName2"
												placeholder="Full Name *"
												required
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input">
											<input
												type="email"
												name="cfEmail2"
												placeholder="Email Address *"
												required
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input custom-phone-input contact2-phone">
											<PhoneInput
												country={"us"}
												value={phone}
												onChange={(phone) => setPhone(phone)}
												enableSearch={true}
												searchPlaceholder="Search country..."
												searchNotFound="No country found"
												inputProps={{
													name: 'cfPhone2',
													required: true,
													autoFocus: false
												}}
												containerClass="phone-container"
												inputClass="phone-input-field"
												buttonClass="phone-dropdown-button"
											/>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-input">
											<input
												type="text"
												name="cfSubject2"
												placeholder="Subject *"
												required
											/>
										</div>
									</div>
									<div className="col-sm-12">
										<div className="form-input message-input">
											<textarea
												name="cfMessage2"
												id="message"
												placeholder="Type message *"
												required
											></textarea>
										</div>
									</div>
									<div className="submit-btn">
										<ButtonPrimary
											text={isSubmitting ? "Sending..." : "Send Message"}
											type={"submit"}
											disabled={isSubmitting}
										/>
									</div>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
			<div className="bg-shape-1">
				<img src="/images/shape/pattern-2.svg" alt="" />
			</div>
			<div className="bg-shape-2">
				<img src="/images/shape/pattern-3.svg" alt="" />
			</div>
		</section>
	);
};

export default Contact2;
