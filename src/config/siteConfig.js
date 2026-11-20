// Global site configuration
export const siteConfig = {
    // Contact Information
    phone: {
        display: "",
        link: "",
    },

    // Company Information
    company: {
        name: "Alcalix Systems Inc.",
        tagline: "AI-Driven Digital Transformation",
    },

    // Social Media & Contact
    email: "office@alcalix.com",
    socialLinks: {
        linkedin: "https://www.linkedin.com/company/alcalix-systems/",
        instagram: "https://www.instagram.com/alcalix.inc",
        twitter: "https://x.com/AlcalixInc",
        facebook: "https://www.facebook.com/", // Placeholder
        youtube: "https://www.youtube.com/" // Placeholder
    },

    // Operating Regions
    regions: ["USA"],

    // Brand Assets
    logo: "/logo/horizontal/png/alcalix-horizontal-color-1600.png",
    logoLight: "/logo/horizontal/png/alcalix-horizontal-reversed-transparent-1600.png",

    // API Configuration
    blogApiUrl: (process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://wp.enfyjobs.com").replace(/\/$/, ""),
};

export default siteConfig;
