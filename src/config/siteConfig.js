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
        shortName: "Alcalix",
        tagline: "U.S. IT & Non-IT Staffing Solutions",
        url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.alcalix.com").replace(/\/$/, ""),
    },

    // Social Media & Contact
    email: "connect@alcalix.com",

    // Primary Office Address
    address: {
        street: "180 State Street, Suite 225",
        city: "Southlake",
        state: "TX",
        stateFull: "Texas",
        zip: "76092",
        country: "USA",
        countryFull: "United States",
        full: "180 State Street, Suite 225, Southlake, TX, 76092, USA",
        fullWithoutCountry: "180 State Street, Suite 225, Southlake, TX, 76092",
        cityState: "Southlake, Texas, USA",
        mapDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=180+State+Street+Suite+225+Southlake+TX+76092",
        mapViewUrl: "https://maps.google.com/?q=180+State+Street+Suite+225+Southlake+TX+76092",
        mapEmbedUrl: "https://maps.google.com/maps?q=180%20State%20Street%2C%20Suite%20225%2C%20Southlake%2C%20TX%2076092&t=&z=15&ie=UTF8&iwloc=&output=embed",
        toString() {
            return this.full;
        },
    },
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
