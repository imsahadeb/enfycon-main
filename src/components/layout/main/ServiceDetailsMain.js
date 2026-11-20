import ServicePageHero from "@/components/templates/services/ServicePageHero";
import ServicesDetailsPrimary from "@/components/sections/services/ServicesDetailsPrimary";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import getALlServices from "@/libs/getALlServices";
import getPreviousNextItem from "@/libs/getPreviousNextItem";

const ServiceDetailsMain = ({ currentItemId }) => {
	const items = getALlServices();
	const currentId = currentItemId;
	const { prevId, nextId, currentItem, isPrevItem, isNextItem } =
		getPreviousNextItem(items, currentId);
	const { category, categoryId } = currentItem || {};

	const breadcrums = [
		{ name: "Services", path: "/services" },
	];

	if (category && categoryId) {
		breadcrums.push({ name: category, path: `/services/${categoryId}` });
	}

	return (
		<div>
			<ServicePageHero serviceSlug={currentId} breadcrums={breadcrums} />
			<ServicesDetailsPrimary
				option={{
					currentItem,
					items,
					currentId,
					prevId,
					nextId,
					isPrevItem,
					isNextItem,
				}}
			/>
			<WhyUsSection items={currentItem?.whyUsItems} description={currentItem?.desc} />
		</div>
	);
};

export default ServiceDetailsMain;
