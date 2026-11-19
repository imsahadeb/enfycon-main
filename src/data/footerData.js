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
        { label: "AI & Allied Services", link: "/services/ai-allied-services" },
        { label: "IT Professional Staffing", link: "/services/it-professional-staffing" },
        { label: "Data & Analytics", link: "/services/data-analytics" },
        { label: "Cybersecurity Services", link: "/services/cybersecurity-services" },
    ],
    company: [
        { label: "About Us", link: "/about" },
        { label: "Contact Us", link: "/contact-us" },
        { label: "Blogs", link: "/blogs" },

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
        address: "180 State Street, Suite 225, Southlake, TX 76092, United States",
        phone: "+1 201.201.7078",
        email: "office@alcalix.com"
    }
};
