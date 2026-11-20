import getALlServices from "@/libs/getALlServices";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";

const ServicePageHero = ({ serviceSlug, breadcrums }) => {
	const services = getALlServices({ includeUSStaffing: true });
	const serviceIndex = services.findIndex((item) => item.id === serviceSlug);
	const service = services[serviceIndex];
	if (!service) return null;
	const heroStyles = ["service-editorial-clean", "service-editorial", "service-split"];
	const isDedicatedEngineeringPods = serviceSlug === "dedicated-engineering-pods";
	const heroStyle = service.heroStyle || (serviceSlug === "us-it-staffing"
		? heroStyles[2]
		: serviceSlug === "industrial-skilled-workforce"
			? heroStyles[0]
		: isDedicatedEngineeringPods ? heroStyles[0] : heroStyles[serviceIndex % heroStyles.length]);
	const capabilities = heroStyle === "service-editorial-clean"
		? []
		: (service.keyBenefits?.length ? service.keyBenefits : service.challenges)
			?.slice(0, 4)
			.map((item) => item.title);

	return (
		<FullScreenHero
			title={service.title}
			text={service.desc}
			breadcrums={breadcrums || [
				{ name: "Services", path: "/services" },
				{ name: service.category, path: `/services/${service.categoryId}` },
			]}
			image={serviceSlug === "us-it-staffing"
				? "/images/service/technology-talent-hero.webp"
				: service.img4 || service.img}
			imageAlt={service.imageAlt || `${service.title} service`}
			ctaText={serviceSlug === "industrial-skilled-workforce" ? "Request workforce" : undefined}
			capabilities={capabilities}
			variant={heroStyle}
		/>
	);
};

export default ServicePageHero;
