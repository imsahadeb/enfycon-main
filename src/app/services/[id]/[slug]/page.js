
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { serviceCategories } from "@/data/servicesData";
import { usStaffingCategories } from "@/data/usStaffingServices";
import { notFound } from "next/navigation";
import { generateDynamicMetadata } from "@/libs/seo";
import getALlServices from "@/libs/getALlServices";

// Import Templates
import AIServiceTemplate from "@/components/templates/services/AIServiceTemplate";
import StaffingServiceTemplate from "@/components/templates/services/StaffingServiceTemplate";
import DefaultServiceTemplate from "@/components/templates/services/DefaultServiceTemplate";
import CyberSecurityServiceTemplate from "@/components/templates/services/CyberSecurityServiceTemplate";
import ModernServiceTemplate from "@/components/templates/services/ModernServiceTemplate";
import USStaffingDetailTemplate from "@/components/templates/services/USStaffingDetailTemplate";

const items = getALlServices({ includeUSStaffing: true });

// Map category IDs to their specific template components
const TEMPLATE_MAP = {
    'ai-allied-services': ModernServiceTemplate,
    'it-professional-staffing': StaffingServiceTemplate,
    'cybersecurity-services': CyberSecurityServiceTemplate,
    'data-analytics': ModernServiceTemplate,
    // Add more mappings here as needed
};

export async function generateMetadata({ params }) {
    return generateDynamicMetadata({
        params,
        items,
        resourceName: "Service",
        keywordContext: (item) => {
            const challenges = item.challenges?.map(c => `${c.title} ${c.desc}`).join(" ") || "";
            const keyBenefits = item.keyBenefits?.map(b => `${b.title} ${b.desc}`).join(" ") || "";
            const faqs = item.faqs?.map(f => `${f.question} ${f.answer}`).join(" ") || "";
            const whyAlcalix = item.whyAlcalix?.join(" ") || "";
            return `${item.title} ${item.desc} ${item.overview || ""} ${challenges} ${keyBenefits} ${faqs} ${whyAlcalix}`;
        },
        idParamName: "slug",
        canonicalBuilder: ({ id, slug }) => `/services/${id}/${slug}`,
    });
}

export default async function ServiceDetails({ params }) {
    // 'id' here corresponds to the Category ID (first segment)
    // 'slug' corresponds to the Service ID (second segment)
    const { id, slug } = await params;

    // Validate Category (id)
    const categoryData = [...serviceCategories, ...usStaffingCategories].find(c => c.id === id);

    if (!categoryData) {
        notFound();
    }

    // Validate Service within Category
    const serviceData = categoryData.services.find(s => s.id === slug);

    if (!serviceData) {
        notFound();
    }

    // Select the appropriate template based on the category ID
    // If no specific template is found, fallback to DefaultServiceTemplate
    const TemplateComponent = usStaffingCategories.some((category) => category.id === id)
        ? USStaffingDetailTemplate
        : TEMPLATE_MAP[id] || DefaultServiceTemplate;

    return (
        <div>
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        {/* Render the selected template, passing the service slug */}
                        {usStaffingCategories.some((category) => category.id === id)
                            ? <TemplateComponent category={categoryData} service={serviceData} />
                            : <TemplateComponent serviceSlug={slug} />}
                    </main>
                    <Footer2 />
                </div>
            </div>

            <ClientWrapper />
        </div>
    );
}

export async function generateStaticParams() {
    const params = [];
    [...serviceCategories, ...usStaffingCategories].forEach(category => {
        category.services.forEach(service => {
            params.push({
                id: category.id,
                slug: service.id
            });
        });
    });
    return params;
}
