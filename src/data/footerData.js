import siteConfig from "@/config/siteConfig";

export const footerData = {
    socialLinks: [
        { icon: "fa-brands fa-linkedin-in", link: siteConfig.socialLinks.linkedin },
        { icon: "fa-brands fa-facebook-f", link: siteConfig.socialLinks.facebook },
        { icon: "fa-brands fa-x-twitter", link: siteConfig.socialLinks.twitter },
        { icon: "fa-brands fa-youtube", link: siteConfig.socialLinks.youtube },
        { icon: "fa-brands fa-instagram", link: siteConfig.socialLinks.instagram },
    ],
    services: [
        { label: "U.S. IT Staffing", link: "/services/us-it-staffing" },
        { label: "U.S. Non-IT Staffing", link: "/services/us-non-it-staffing" },
        { label: "Contract & Temporary Staffing", link: "/services/contract-temporary-staffing" },
        { label: "Direct Hire & Permanent Placement", link: "/services/direct-hire-permanent-placement" },
    ],
    company: [
        { label: "About Us", link: "/about" },
        { label: "Contact Us", link: "/contact-us" },

        // { label: "History", link: "/history" }
        // { label: "Awards & Recognitions", link: "#" },
        // { label: "Philosophy", link: "#" },
        // { label: "Quality", link: "#" },
        // { label: "Code of Ethics", link: "#" },
        // { label: "Social Responsibility", link: "#" },
    ],
  
    otherLinks: [
        { label: "Contact Us", link: "/contact-us" },
        { label: "Feedback", link: "#" },
        { label: "Career", link: "/careers" },
        // { label: "Recruitment Fraud Alert", link: "#" },
        { label: "Privacy Policy", link: "/privacy-policy" },
        // { label: "Cookie Policy", link: "/terms-and-conditions" },
        { label: "Terms of use", link: "/terms-and-conditions" },
        // { label: "Disclaimer", link: "#" },
        // { label: "Brand Name Disclaimer", link: "#" },
        // { label: "Media Kit", link: "#" },
    ],
    contactInfo: {
        description: "Accelerating your digital future with AI-driven innovation and engineering excellence.",
        address: siteConfig.address.full,
        phone: siteConfig.phone.display,
        email: siteConfig.email,
    }
};
