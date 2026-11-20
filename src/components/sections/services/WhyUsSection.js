"use client";

import React from "react";

const WhyUsSection = ({ items = [], description }) => {
    if (!items.length) return null;

    const renderTitle = (title) => {
        const words = title.split(" ");
        return (
            <>
                {words.map((word, index) => (
                    <span key={index} className={index === 1 ? "highlight" : ""}>
                        {word}{index < words.length - 1 ? " " : ""}
                    </span>
                ))}
            </>
        );
    };

    return (
        <section className="tj-why-us-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading">
                            <h2 className="sec-title">Why us</h2>
                            {description && <p className="why-us-intro">{description}</p>}
                        </div>
                    </div>
                </div>
                <div className="why-us-grid">
                    {items.map((item, idx) => (
                        <div key={idx} className="why-us-item wow fadeInUp" data-wow-delay={`${0.1 * (idx + 1)}s`}>
                            <div className="icon">
                                <i className={item.icon}></i>
                            </div>
                            <h3 className="title">
                                {renderTitle(item.title)}
                            </h3>
                            <p className="desc">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUsSection;
