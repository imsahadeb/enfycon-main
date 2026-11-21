"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const staffingSpecialties = [
	{
		id: "it-professionals",
		label: "IT talent",
		title: "IT professionals",
		image: "/images/service/technology-talent-hero.webp",
		imageAlt: "Technology professional working in a modern office",
		roles: "Software, cloud, infrastructure, and IT support roles.",
		link: "/services/us-it-staffing",
	},
	{
		id: "business-operations",
		label: "Non-IT talent",
		title: "Business & operations",
		image: "/images/staffing/workforce.webp",
		imageAlt: "Business professionals collaborating around a table",
		roles: "Administrative, HR, finance, customer service, and operations.",
		link: "/services/us-non-it-staffing",
	},
	{
		id: "skilled-workforce",
		label: "Non-IT talent",
		title: "Skilled labor & trades",
		image: "/images/service/industrial-skilled-workforce.png",
		imageAlt: "Skilled workers prepared for hands-on industrial work",
		roles: "Warehouse, manufacturing, trades, and other hands-on roles.",
		link: "/services/us-non-it-staffing",
	},
	{
		id: "data-analytics",
		label: "IT talent",
		title: "Data & analytics",
		image: "/images/service/data-engineering.jpg",
		imageAlt: "Data professional reviewing analytics on a screen",
		roles: "Data analysts, engineers, BI developers, and AI specialists.",
		link: "/services/us-it-staffing/data-ai-talent",
	},
	{
		id: "security-support",
		label: "IT talent",
		title: "Cybersecurity & support",
		image: "/images/service/security-assessment.jpg",
		imageAlt: "Cybersecurity professional monitoring systems",
		roles: "Security analysts, service desk, and technical support roles.",
		link: "/services/us-it-staffing/cybersecurity-it-support",
	},
];

const OurLegacy = () => {
	const swiperRef = useRef(null);

	return (
		<section className="alcalix-legacy-section staffing-specialties-section section-gap" aria-labelledby="staffing-specialties-title">
			<div className="container">
				<div className="staffing-specialties-heading">
					<div>
						<span className="legacy-eyebrow">U.S. staffing specialties</span>
						<h2 id="staffing-specialties-title" className="legacy-title">Talent for every team.</h2>
						<p>Explore the IT, business, operations, and skilled workforce roles we help employers fill.</p>
					</div>
					<div className="staffing-specialties-controls" aria-label="Staffing specialties carousel controls">
						<button type="button" className="staffing-specialties-prev" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous specialties">
							<i className="tji-arrow-left" aria-hidden="true" />
						</button>
						<button type="button" className="staffing-specialties-next" onClick={() => swiperRef.current?.slideNext()} aria-label="Next specialties">
							<i className="tji-arrow-right" aria-hidden="true" />
						</button>
					</div>
				</div>

				<Swiper
					onSwiper={(swiper) => { swiperRef.current = swiper; }}
					spaceBetween={20}
					slidesPerView={1.12}
					speed={650}
					grabCursor
					pagination={{ clickable: true, el: ".staffing-specialties-pagination" }}
					navigation={{ prevEl: ".staffing-specialties-prev", nextEl: ".staffing-specialties-next" }}
					modules={[Navigation, Pagination]}
					breakpoints={{
						576: { slidesPerView: 2, spaceBetween: 20 },
						992: { slidesPerView: 3, spaceBetween: 24 },
					}}
					className="staffing-specialties-swiper"
				>
					{staffingSpecialties.map((specialty) => (
						<SwiperSlide key={specialty.id}>
							<article className="staffing-specialty-card">
								<Link href={specialty.link} className="staffing-specialty-card__media">
									<Image src={specialty.image} alt={specialty.imageAlt} fill sizes="(max-width: 575px) 88vw, (max-width: 991px) 46vw, 31vw" quality={85} />
								</Link>
								<div className="staffing-specialty-card__content">
									<span>{specialty.label}</span>
									<h3><Link href={specialty.link}>{specialty.title}</Link></h3>
									<p>{specialty.roles}</p>
									<Link href={specialty.link} className="staffing-specialty-card__link">
										Explore roles <i className="tji-arrow-right-long" aria-hidden="true" />
									</Link>
								</div>
							</article>
						</SwiperSlide>
					))}
				</Swiper>
				<div className="staffing-specialties-pagination" aria-label="Choose a specialties slide" />
			</div>
		</section>
	);
};

export default OurLegacy;
