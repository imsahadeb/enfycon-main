import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Contact2 from "@/components/sections/contacts/Contact2";
import HeroInner from "@/components/sections/hero/HeroInner";
import ServicesCategorized from "@/components/sections/services/ServicesCategorized";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { serviceCategories } from "@/data/servicesData";
import { usStaffingCategories } from "@/data/usStaffingServices";
import USStaffingCategoryPage from "@/components/templates/services/USStaffingCategoryPage";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import { constructMetadata } from "@/libs/seo";

export async function generateStaticParams() {
    return [...serviceCategories, ...usStaffingCategories].map((category) => ({
        id: category.id,
    }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const category = [...serviceCategories, ...usStaffingCategories].find(c => c.id === id);

    if (!category) {
        return constructMetadata({
            title: "Service Category | Alcalix Systems Inc.",
            description: "Discover our specialized U.S. IT and non-IT staffing services.",
            noIndex: true,
        });
    }

    return constructMetadata({
        title: category.metaTitle || `${category.name} | Services | Alcalix Systems Inc.`,
        description: category.metaDescription || category.desc || "Discover our specialized U.S. IT and non-IT staffing services.",
        canonicalUrl: `/services/${id}`,
    });
}

export default async function ServiceCategoryPage({ params }) {
    const { id } = await params;
    const category = [...serviceCategories, ...usStaffingCategories].find(c => c.id === id);
    const whyUsItems = category?.services
        ? [0, 1].flatMap((itemIndex) =>
            category.services
                .map((service) => service.whyUsItems?.[itemIndex])
                .filter(Boolean)
        ).slice(0, 6)
        : [];

    if (usStaffingCategories.some((item) => item.id === id)) {
        return (
            <div>
                <BackToTop />
                <Header />
                <div id="smooth-wrapper">
                    <div id="smooth-content">
                        <main><USStaffingCategoryPage category={category} /><Contact2 /></main>
                        <Footer2 />
                    </div>
                </div>
                <ClientWrapper />
            </div>
        );
    }

    // Fallback title if category not found (though generateStaticParams handles valid paths)
    const pageTitle = category ? category.name : "Services";
    const pageText = category ? category.title : "Services";

    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeroInner title={pageTitle} text={pageText} />
                        <ServicesCategorized activeCategoryId={id} />
                        <WhyUsSection items={whyUsItems} description={category?.desc} />
                        <Contact2 />
                    </main>
                    <Footer2 />
                </div>
            </div>

            <ClientWrapper />
        </div>
    );
}
