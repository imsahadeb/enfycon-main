"use client";

import React from "react";

const WhyUsSection = ({ items = [], description, title = "Why us", className = "" }) => {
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

    const getEntryAnimation = (index) => {
        const column = index % 3;
        if (column === 0) return "fadeInLeft";
        if (column === 2) return "fadeInRight";
        return "fadeInUp";
    };

    return (
        <section className={`tj-why-us-section section-gap ${className}`}>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading">
                            <h2 className="sec-title">{title}</h2>
                            {description && <p className="why-us-intro">{description}</p>}
                        </div>
                    </div>
                </div>
                <div className="why-us-grid">
                    {items.map((item, idx) => (
                        <div key={idx} className={`why-us-item wow ${getEntryAnimation(idx)}`} data-wow-delay={`${0.12 * idx}s`}>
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
