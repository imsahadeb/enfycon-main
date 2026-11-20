import Link from "next/link";
import Image from "next/image";
import React from "react";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const FullScreenHero = ({ title, text, breadcrums = [], image, id, variant, imageAlt, capabilities = [], ctaText = "Talk to a specialist" }) => {
	const isDetailHero = variant?.startsWith("service-") || variant?.startsWith("industry-");
	if (isDetailHero) {
		const isIndustryHero = variant?.startsWith("industry-");
		const style = variant.replace(/^(service|industry)-/, "");
		const isSplit = style === "split";
		const isRail = style === "rail";
		const breadcrumb = (
			<nav className="tj-industry-hero-breadcrumbs" aria-label="Breadcrumb">
				<span><i className="tji-home" aria-hidden="true"></i></span>
				<span><Link href="/">Home</Link></span>
				<span><i className="tji-arrow-right" aria-hidden="true"></i></span>
				{breadcrums.map(({ name, path }, idx) => (
					<React.Fragment key={`${name}-${idx}`}>
						<span><Link href={path || "/"}>{name}</Link></span>
						<span><i className="tji-arrow-right" aria-hidden="true"></i></span>
					</React.Fragment>
				))}
				<span aria-current="page">Overview</span>
			</nav>
		);
		const serviceCopy = (
			<>
				{breadcrumb}
				<h1 className="title">{title}</h1>
				<div className="desc">
					{Array.isArray(text)
						? text.map((paragraph, index) => <p key={index}>{paragraph}</p>)
						: <p>{text}</p>}
				</div>
				<div className="tj-service-detail-hero__actions">
					<ButtonPrimary text={ctaText} url="/contact-us" />
				</div>
			</>
		);
		const capabilityList = capabilities?.length > 0 && (
			<ol>
				{capabilities.map((capability) => <li key={capability}>{capability}</li>)}
			</ol>
		);

		return (
			<section id={id} className={`tj-service-detail-hero ${variant} service-${style}`}>
				<div className="tj-service-detail-hero__media">
					<Image
						src={image || "/images/bg/service-banner.jpg"}
						alt={imageAlt || (isIndustryHero ? `${title} industry` : `${title} service`)}
						fill
						priority
						sizes="100vw"
						style={{ objectFit: "cover", objectPosition: "center 38%" }}
					/>
				</div>
				<div className={`container tj-service-detail-hero__container${isRail ? " tj-service-detail-hero__container--rail" : ""}`}>
					<div className="tj-service-detail-hero__content wow fadeInUp" data-wow-delay=".15s">
						{serviceCopy}
					</div>
					{isRail && capabilityList && (
						<aside className="tj-service-detail-hero__rail" aria-label={isIndustryHero ? "Industry outcomes" : "Service capabilities"}>
							<span className="tj-service-detail-hero__eyebrow">{isIndustryHero ? "Where we help" : "What we deliver"}</span>
							{capabilityList}
						</aside>
					)}
				</div>
				{!isRail && !isSplit && capabilities?.length > 0 && (
					<aside className="tj-service-detail-hero__band wow fadeInUp" data-wow-delay=".3s" aria-label={isIndustryHero ? "Industry outcomes" : "Service capabilities"}>
						<div className="container">
							{capabilityList}
						</div>
					</aside>
				)}
				{isSplit && <div className="tj-service-detail-hero__split-rule" aria-hidden="true" />}
			</section>
		);
	}

    return (
        <section id={id} className="tj-industry-hero">
            <div
                className="industry-hero-bg"
                style={{
                    backgroundImage: `url('${image ? image : "/images/bg/service-banner.jpg"}')`,
                }}
            ></div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="tj-industry-hero-content">
                            <div className="tj-industry-hero-breadcrumbs">
                                <span>
                                    <i className="tji-home"></i>
                                </span>
                                <span>
                                    <Link href="/">Home</Link>
                                </span>
                                <span>
                                    <i className="tji-arrow-right"></i>
                                </span>
                                {breadcrums?.length
                                    ? breadcrums?.map(({ name, path }, idx) => (
                                        <React.Fragment key={idx}>
                                            <span>
                                                <Link href={path ? path : "/"}>{name}</Link>
                                            </span>
                                            <span>
                                                <i className="tji-arrow-right"></i>
                                            </span>
                                        </React.Fragment>
                                    ))
                                    : ""}
                                <span>Overview</span>
                            </div>
                            <h1 className="title">{title}</h1>
                            <div className="desc">
                                {Array.isArray(text) ? (
                                    text.map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))
                                ) : (
                                    <p>{text}</p>
                                )}
                            </div>
                            <div className="tj-industry-hero-button">

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FullScreenHero;
