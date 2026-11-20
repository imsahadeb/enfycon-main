"use client";
import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";

const locations = [
    {
        title: "USA Office",
        address: siteConfig.address.full,
        phone: siteConfig.phone.display,
        email: siteConfig.email,
        image: "/images/locations/texas.png",
    },
];

const LocationSection = ({ id }) => {
    return (
        <section id={id} className="tj-location-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading text-center mb-5">
                            <span className="sub-title">
                                <i className="tji-location-3"></i>Our Location
                            </span>
                            <h2 className="sec-title">
                                USA Presence, <span>Local Excellence</span>
                            </h2>
                        </div>
                    </div>
                </div>

                {/* USA Location */}
                <div className="row row-gap-4 justify-content-center">
                    {locations.map((loc, index) => (
                        <div key={index} className="col-lg-6 col-md-8">
                            <div className="location-card wow fadeInUp" data-wow-delay={`${0.1 * (index + 1)}s`}>
                                <div className="location-image">
                                    <Image
                                        src={loc.image}
                                        alt={loc.title}
                                        width={600}
                                        height={350}
                                        className="img-fluid"
                                    />
                                </div>
                                <div className="location-content p-4">
                                    <h3 className="location-title mb-3">{loc.title}</h3>
                                    <div className="location-info">
                                        <p className="address">
                                            <i className="tji-location-3"></i> {loc.address}
                                        </p>
                                        <p className="contact-link">
                                            <i className="tji-envelop"></i>
                                            <Link href={`mailto:${loc.email}`}>{loc.email}</Link>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
