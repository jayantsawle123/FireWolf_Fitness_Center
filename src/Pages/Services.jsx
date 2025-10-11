import React from 'react';
import './Services.css';

// Service data for easy management and mapping
const servicesData = [
    {
        title: "PERSONAL TRAINING",
        icon: "💪", // Use an emoji or replace with an icon component
        description: "One-on-one sessions tailored to your specific goals, ensuring maximum results and form correction.",
    },
    {
        title: "GROUP FITNESS CLASSES",
        icon: "🔥",
        description: "High-energy classes like HIIT, Spin, and Yoga designed to motivate and build community strength.",
    },
    {
        title: "NUTRITION CONSULTATION",
        icon: "🥗",
        description: "Expert guidance on diet planning, supplements, and lifestyle changes for sustainable health.",
    },
    {
        title: "OPEN GYM ACCESS",
        icon: "🏋️",
        description: "24/7 access to our state-of-the-art equipment and full facility areas.",
    },
    {
        title: "SPORTS MASSAGE & RECOVERY",
        icon: "🧘",
        description: "Professional recovery services to reduce muscle soreness and speed up regeneration.",
    },
    {
        title: "ONLINE COACHING",
        icon: "💻",
        description: "Customized virtual training and check-ins for those who prefer to train remotely.",
    },
];

const Services = () => {
    return (
        <div className="services-page">
            
            {/* Services Hero Section */}
            <section className="services-hero section-padding text-center">
                <div className="container">
                    <h1 className="text-primary">YOUR FITNESS ARSENAL</h1>
                    <p className="services-subtitle">
                        Explore the powerful services and programs designed to unlock your full potential at FireWolf.
                    </p>
                </div>
            </section>

            {/* Services Grid Section */}
            <section className="services-grid-section section-padding">
                <div className="container">
                    <h2 className="section-heading text-center">OUR POWERFUL OFFERINGS</h2>
                    <div className="services-grid">
                        {servicesData.map((service, index) => (
                            <div className="service-card" key={index}>
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <button className="btn-service">Learn More</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA/Booking Section */}
            <section className="cta-services section-padding text-center">
                <div className="container">
                    <h2 style={{ color: 'var(--color-secondary)' }}>READY TO TRAIN LIKE A WOLF?</h2>
                    <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem' }}>
                        Book a free consultation today and map out your transformation plan.
                    </p>
                    <button className="btn-primary">BOOK CONSULTATION</button>
                </div>
            </section>
        </div>
    );
};

export default Services;