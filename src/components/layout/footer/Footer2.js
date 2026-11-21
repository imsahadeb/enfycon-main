"use client";
import Link from "next/link";
import { footerData } from "@/data/footerData";
import { usePathname } from "next/navigation";
import siteConfig from "@/config/siteConfig";

const Footer2 = () => {
	const pathname = usePathname();
	// Helper to determine if a link is active
	const isActive = (path) => pathname === path;

	return (
		<footer className="tj-footer-section footer-2">
			<div className="container">
				{/* Main Footer Area */}
				<div className="footer-main-area">
					<div className="row g-4 justify-content-between">
						{/* Brand */}
						<div className="col-xl-4 col-lg-4 col-md-12">
							<div className="footer-widget footer-col-1">
								<div className="logo-area mb-4">
									<Link href="/">
										<img src={siteConfig.logoLight} alt="Alcalix" />
									</Link>
								</div>
								<p className="desc mb-4">
									{footerData.contactInfo.description}
								</p>

								<div className="social-icons">
									{footerData.socialLinks.map((social, index) => (
										<Link key={index} href={social.link} target="_blank" rel="noreferrer" aria-label={social.icon.replace("fa-brands fa-", "")} className="mx-2 social-icon-link">
											<i className={social.icon}></i>
										</Link>
									))}
								</div>
							</div>
						</div>

						{/* Staffing Services */}
						<div className="col-xl-3 col-lg-3 col-md-6">
							<div className="footer-widget widget-nav-menu">
								<h5 className="title">Staffing Services</h5>
								<ul>
									{footerData.services.map((service) => (
										<li key={service.link}>
											<Link
												href={service.link}
												className={isActive(service.link) ? "active" : ""}
											>
												{service.label}
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
						{/* Company */}
						<div className="col-xl-2 col-lg-2 col-md-6">
							<div className="footer-widget widget-nav-menu">
								<h5 className="title">Company</h5>
								<ul>
									{footerData.company.map((item) => (
										<li key={item.link}>
											<Link
												href={item.link}
												className={isActive(item.link) ? "active" : ""}
											>
												{item.label}
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
						{/* Contact */}
						<div className="col-xl-3 col-lg-3 col-md-12">
							<div className="footer-widget">
								<h5 className="title">Contact</h5>
								<p className="address mb-3">{footerData.contactInfo.address}</p>
								<a href={`mailto:${footerData.contactInfo.email}`}>
									<i className="fa-solid fa-envelope me-2" aria-hidden="true"></i>
									{footerData.contactInfo.email}
								</a>
							</div>
						</div>
					</div>
				</div>

				{/* Copyright - kept simple */}
				<div className="tj-copyright-area-2" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
					<div className="row">
						<div className="col-12">
							<div className="copyright-content-area d-flex flex-wrap justify-content-between align-items-center">
								<div className="copyright-text">
									<p className="mb-0">
										&copy; {new Date().getFullYear()} Alcalix Systems Inc. All Rights Reserved.
									</p>
								</div>
								<div className="copyright-menu">
									<ul className="d-flex list-unstyled m-0 gap-3 align-items-center">
										<li>
											<Link href="/privacy-policy">Privacy Policy</Link>
										</li>
										<li>
											<Link href="/terms-and-conditions">Terms & Condition</Link>
										</li>
										
										<li>
											<Link href="/sitemap">Site Map</Link>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer2;
