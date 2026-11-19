"use client";

import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { excelCapabilities } from "@/data/excelAt";

const renderCapabilityIcon = (type) => {
	switch (type) {
		case "cloud":
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
				</svg>
			);
		case "strategy":
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M9 18h6"></path>
					<path d="M10 22h4"></path>
					<path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"></path>
				</svg>
			);
		case "code":
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<polyline points="16 18 22 12 16 6"></polyline>
					<polyline points="8 6 2 12 8 18"></polyline>
					<line x1="14" y1="4" x2="10" y2="20"></line>
				</svg>
			);
		case "staffing":
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
					<circle cx="9" cy="7" r="4"></circle>
					<path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
					<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
				</svg>
			);
		case "workforce":
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
				</svg>
			);
		case "security":
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
					<path d="m9 12 2 2 4-4"></path>
				</svg>
			);
		default:
			return (
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="10"></circle>
					<polyline points="12 6 12 12 16 14"></polyline>
				</svg>
			);
	}
};

const WhatWeExcelAt = () => {
	return (
		<section className="alcalix-excel-section section-gap">
			<div className="container">
				{/* Centered Section Header */}
				<div className="section-header-centered text-center">
					<span className="excel-eyebrow wow fadeInUp" data-wow-delay=".1s">
						What We Excel At
					</span>
					<h2 className="excel-sec-title sec-title title-anim">
						Empowering Your Business with Agile &amp; Scalable Tech Solutions
					</h2>
				</div>

				{/* Boxed Carousel Track */}
				<div className="carousel-outer-wrap">
					{/* Prev Navigation Button */}
					<button
						type="button"
						className="carousel-nav-btn prev-btn excel-prev"
						aria-label="Previous capabilities"
					>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<line x1="19" y1="12" x2="5" y2="12"></line>
							<polyline points="12 19 5 12 12 5"></polyline>
						</svg>
					</button>

					{/* Swiper Slider */}
					<Swiper
						slidesPerView={1}
						spaceBetween={20}
						loop={true}
						speed={750}
						autoplay={{
							delay: 3500,
							disableOnInteraction: false,
							pauseOnMouseEnter: true,
						}}
						navigation={{
							prevEl: ".excel-prev",
							nextEl: ".excel-next",
						}}
						pagination={{
							el: ".excel-pagination",
							clickable: true,
						}}
						breakpoints={{
							576: {
								slidesPerView: 1,
								spaceBetween: 20,
							},
							768: {
								slidesPerView: 2,
								spaceBetween: 24,
							},
							1024: {
								slidesPerView: 3,
								spaceBetween: 28,
							},
						}}
						modules={[Autoplay, Navigation, Pagination]}
						className="excel-swiper-slider"
					>
						{excelCapabilities.map((item) => (
							<SwiperSlide key={item.id}>
								<div className="excel-card">
									<div className="card-photo-wrap">
										<div className="image-inner-overflow">
											<Image
												src={item.image}
												alt={item.title}
												width={420}
												height={220}
												quality={85}
												className="excel-card-img"
											/>
											<div className="card-photo-overlay"></div>
										</div>
										<div className="card-icon-badge">
											{renderCapabilityIcon(item.iconType)}
										</div>
									</div>
									<div className="card-content-body">
										<h3 className="card-title">{item.title}</h3>
										<p className="card-text">{item.description}</p>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>

					{/* Next Navigation Button */}
					<button
						type="button"
						className="carousel-nav-btn next-btn excel-next"
						aria-label="Next capabilities"
					>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<line x1="5" y1="12" x2="19" y2="12"></line>
							<polyline points="12 5 19 12 12 19"></polyline>
						</svg>
					</button>

					{/* Pagination Indicator */}
					<div className="excel-pagination carousel-pagination-dots"></div>
				</div>
			</div>
		</section>
	);
};

export default WhatWeExcelAt;
