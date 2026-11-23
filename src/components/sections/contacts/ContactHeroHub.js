"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import siteConfig from "@/config/siteConfig";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import ContactFormCustom from "@/components/sections/contacts/ContactFormCustom";

const ContactHeroHub = () => {
	const requestDialogRef = useRef(null);

	return (
		<section className="alcalix-contact-hero">
			<div className="contact-hero-photo" aria-hidden="true">
				<Image
					src="/images/us-staffing/contact-us.jpg"
					alt=""
					fill
					priority
					sizes="100vw"
				/>
			</div>
			<div className="contact-hero-overlay" aria-hidden="true" />

			<div className="container contact-hero-content">
				<div className="hero-left-content">
					<p className="hero-eyebrow">U.S. Staffing Solutions</p>
					<h1 className="hero-main-title">
						The people your team needs, <span>within reach.</span>
					</h1>
					<p className="hero-main-desc">
						Tell us about the role you need to fill. We recruit technology, business,
						operations, and skilled workforce talent across the United States.
					</p>

					<div className="hero-actions">
						<ButtonPrimary
							type="button"
							text="Request talent"
							className="contact-request-trigger"
							onClick={() => requestDialogRef.current?.showModal()}
						/>
						<Link className="hero-email-link" href={`mailto:${siteConfig.email}`}>
							<i className="fa-regular fa-envelope" aria-hidden="true" />
							{siteConfig.email}
						</Link>
					</div>

					<p className="hero-careers-note">
						Looking for work?{" "}
						<Link href="/careers" className="careers-link">
							Browse open roles <span aria-hidden="true">→</span>
						</Link>
					</p>
				</div>
			</div>

			<dialog
				ref={requestDialogRef}
				className="contact-request-dialog"
				aria-labelledby="contact-request-title"
				onClick={(event) => {
					if (event.target === event.currentTarget) event.currentTarget.close();
				}}
			>
				<div className="contact-request-dialog__panel">
					<button
						type="button"
						className="contact-request-dialog__close"
						aria-label="Close request form"
						onClick={() => requestDialogRef.current?.close()}
					>
						<span aria-hidden="true">×</span>
					</button>
					<ContactFormCustom
						variant="modal"
					/>
				</div>
			</dialog>
		</section>
	);
};

export default ContactHeroHub;
