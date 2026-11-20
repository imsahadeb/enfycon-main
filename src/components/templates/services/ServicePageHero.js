import getALlServices from "@/libs/getALlServices";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";

const ServicePageHero = ({ serviceSlug, breadcrums }) => {
	const services = getALlServices();
	const serviceIndex = services.findIndex((item) => item.id === serviceSlug);
	const service = services[serviceIndex];
	if (!service) return null;

	const heroStyles = ["service-split", "service-editorial", "service-rail"];
	const usesCleanEditorialHero = serviceSlug === "dedicated-engineering-pods";

	const capabilities = (service.keyBenefits?.length ? service.keyBenefits : service.challenges)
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
			imageAlt={`${service.title} service`}
			capabilities={usesCleanEditorialHero ? [] : capabilities}
			variant={usesCleanEditorialHero ? "service-editorial-clean" : heroStyles[serviceIndex % heroStyles.length]}
		/>
	);
};

export default ServicePageHero;
