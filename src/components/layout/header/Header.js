"use client";
import { memo } from "react";
import { useState } from "react";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import useIsSticky from "@/hooks/useIsSticky";
import ContactMenu from "./ContactMenu";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import Navbar from "./Navbar";

const Header = ({ isStickyHeader = false }) => {
	const [isContactOpen, setIsContactOpen] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const isScrolled = useIsSticky(40, !isStickyHeader);

	// Legacy pages sometimes mount a second <Header isStickyHeader={true} />;
	// the primary header is already fixed and morphs smoothly on scroll.
	if (isStickyHeader) {
		return null;
	}

	const handleContactTogglerClick = () => {
		setIsContactOpen(true);
	};

	const handleMobileTogglerClick = () => {
		setIsMobileMenuOpen(true);
	};

	const handleKeyToggle = (e, handler) => {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			handler();
		}
	};

	return (
		<>
			{/* Offcanvas Contact Menu */}
			<ContactMenu
				isContactOpen={isContactOpen}
				setIsContactOpen={setIsContactOpen}
			/>

			{/* Offcanvas Mobile Menu */}
			<MobileMenu
				isMobileMenuOpen={isMobileMenuOpen}
				setIsMobileMenuOpen={setIsMobileMenuOpen}
			/>

			<header
				className={`header-area header-2 section-gap-x header-absolute ${isScrolled ? "is-scrolled" : ""
					}`}
			>
				<div className="container-fluid">
					<div className="row">
						<div className="col-12">
							<div className="header-wrapper">
								{/* Site Logo */}
								<Logo headerType={2} isStickyHeader={isScrolled} />

								{/* Navigation */}
								<Navbar />

								{/* Header Right Info */}
								<div className="header-right-item d-none d-lg-inline-flex">
									{/* CTA Button */}
									<div className="header-button">
										<ButtonPrimary text={"Contact Us"} url={"/contact-us"} />
									</div>


									{/* Offcanvas Menu Toggle */}
									<div
										role="button"
										tabIndex={0}
										aria-label="Open quick contact menu"
										aria-expanded={isContactOpen}
										className="menu_bar menu_offcanvas d-none d-lg-inline-flex"
										onClick={handleContactTogglerClick}
										onKeyDown={(e) => handleKeyToggle(e, handleContactTogglerClick)}
									>
										<span></span>
										<span></span>
										<span></span>
									</div>
								</div>

								{/* Mobile Menu Bar */}
								<div
									role="button"
									tabIndex={0}
									aria-label="Open navigation menu"
									aria-expanded={isMobileMenuOpen}
									className="menu_bar mobile_menu_bar d-lg-none"
									onClick={handleMobileTogglerClick}
									onKeyDown={(e) => handleKeyToggle(e, handleMobileTogglerClick)}
								>
									<span></span>
									<span></span>
									<span></span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>
		</>
	);
};

export default memo(Header);
