"use client";
import { Fragment, memo, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const AUTOPLAY_INTERVAL_MS = 4000;

const HeroSlider = ({ slides = [] }) => {
	const [activeIndex, setActiveIndex] = useState(0);
	const [cycle, setCycle] = useState(0);

	const slideCount = slides.length;

	const goToSlide = useCallback(
		(idx) => {
			if (!slideCount) return;
			const nextIndex = ((idx % slideCount) + slideCount) % slideCount;
			setActiveIndex(nextIndex);
			setCycle((c) => c + 1);
		},
		[slideCount]
	);

	// Continuous looping autoplay (1 -> 2 -> 3 -> 1 -> ...); resets cleanly on manual step click
	useEffect(() => {
		if (slideCount <= 1) return;
		const timer = setTimeout(() => {
			setActiveIndex((prev) => (prev + 1) % slideCount);
			setCycle((c) => c + 1);
		}, AUTOPLAY_INTERVAL_MS);

		return () => clearTimeout(timer);
	}, [slideCount, cycle]);

	if (!slideCount) return null;

	const currentSlide = slides[activeIndex] || slides[0];
	const titleLines = Array.isArray(currentSlide.titleLines) && currentSlide.titleLines.length
		? currentSlide.titleLines
		: [currentSlide.title];

	return (
		<section
			className="tj-slider-section hero-cinematic"
			aria-roledescription="carousel"
			aria-label="Featured capabilities"
		>
			{/* Full-bleed crossfading background layers with continuous out-to-in zoom */}
			<div className="hero-bg-layers" aria-hidden="true">
				{slides.map((slide, idx) => {
					const isActive = idx === activeIndex;
					return (
						<div
							key={slide.slug || idx}
							className={`hero-bg-layer ${isActive ? "is-active" : ""}`}
						>
							<Image
								src={slide.img || "/images/hero/slider-1.jpg"}
								alt={typeof slide.title === "string" ? slide.title : slide.subtitle || ""}
								fill
								priority={idx === 0}
								sizes="100vw"
								quality={90}
								className="hero-bg-img"
							/>
						</div>
					);
				})}
				<div className="hero-scrim" />
			</div>

			{/* Editorial Content Container */}
			<div className="container hero-content-container">
				<div className="hero-content-wrap">
					<div key={`${activeIndex}-${cycle}`} className="hero-copy-block">
						<div className="hero-eyebrow">{currentSlide.subtitle}</div>
						<h1 className="hero-title">
							{titleLines.map((line, lineIdx) => (
								<span
									key={lineIdx}
									className="hero-title-line"
									style={{ "--line-index": lineIdx }}
								>
									{line}
								</span>
							))}
						</h1>
						<p className="hero-desc">{currentSlide.desc}</p>
						<div className="hero-cta-row">
							<ButtonPrimary
								text={currentSlide.ctaText || "Let's Talk With Us"}
								url="/contact-us"
							/>
							<ButtonPrimary
								text={currentSlide.secondaryText || "Explore Services"}
								url={currentSlide.secondaryUrl || (currentSlide.slug ? (currentSlide.slug.startsWith('/') ? currentSlide.slug : `/services/${currentSlide.slug}`) : "/services")}
								className="btn-outline-light"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Vertical Numbered Stepper (Desktop/Tablet) -> Horizontal Bottom Stepper (Mobile) */}
			{slideCount > 1 && (
				<div className="hero-stepper" role="tablist" aria-label="Select hero slide">
					{slides.map((slide, idx) => {
						const isActive = idx === activeIndex;
						const isConnectorActive = idx < activeIndex || idx === activeIndex;
						return (
							<Fragment key={slide.slug || idx}>
								<button
									type="button"
									role="tab"
									aria-selected={isActive}
									aria-label={`Slide ${idx + 1}: ${slide.subtitle}`}
									className={`hero-stepper-node ${isActive ? "is-active" : ""}`}
									onClick={() => goToSlide(idx)}
								>
									{idx + 1}
								</button>
								{idx < slideCount - 1 && (
									<span
										className={`hero-stepper-line ${isConnectorActive ? "is-active" : ""}`}
										aria-hidden="true"
									/>
								)}
							</Fragment>
						);
					})}
				</div>
			)}
		</section>
	);
};

export default memo(HeroSlider);
