import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import IndustryDetailsPrimary from "@/components/sections/industries/IndustryDetailsPrimary";
import { industriesData } from "@/data/industriesData";
import getPreviousNextItem from "@/libs/getPreviousNextItem";

const industryHeroStyles = ["industry-editorial-clean", "industry-editorial", "industry-split"];

const IndustryDetailsMain = ({ currentItemId }) => {
    const items = industriesData;
    const currentId = currentItemId;
    const { prevId, nextId, currentItem, isPrevItem, isNextItem } =
        getPreviousNextItem(items, currentId);
    const { title } = currentItem || {};
    const itemIndex = items.findIndex(({ id }) => id === currentId);
    const heroStyle = industryHeroStyles[Math.max(itemIndex, 0) % industryHeroStyles.length];
    const industryOutcomes = (currentItem?.benefits?.length ? currentItem.benefits : currentItem?.useCases)
        ?.slice(0, 4)
        .map(({ title: outcomeTitle }) => outcomeTitle);

    return (
        <div>
            <FullScreenHero
                title={title ? title : "Industry Details"}
                text={title ? `${currentItem?.desc}` : "Industry Details"}
                breadcrums={[{ name: "Industries", path: "/industries" }]}
                image={currentItem?.image}
                imageAlt={`${title || "Industry"} technology and operations`}
                capabilities={heroStyle === "industry-editorial-clean" ? [] : industryOutcomes}
                variant={heroStyle}
            />
            <IndustryDetailsPrimary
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
        </div>
    );
};

export default IndustryDetailsMain;
