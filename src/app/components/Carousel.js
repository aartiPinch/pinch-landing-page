'use client';

import React, { useState, useEffect } from 'react';

const logos = [
    { src: '/business standard.svg', alt: 'Business Standard' },
    // Add more logos here if needed
];

const testimonials = [
    {
        text: "Knowing my parents are taken care of back home lets me focus on my work abroad without worry.",
        author: "NRI from Singapore",
    },
    {
        text: "Pinch made my relocation seamless and stress-free — every detail was handled professionally.",
        author: "Tech Professional from Dubai",
    },
    {
        text: "Their concierge service is exceptional — I can finally focus on my work while they manage everything back home.",
        author: "Entrepreneur from London",
    },
];

const Carousel = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev + 1) % testimonials.length);
        }, 3000); // slide every 3 sec
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="max-w-6xl mx-auto px-6 py-10">
            {/* Top heading */}
            <div className="text-center mb-10 select-none">
                <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6">
                    Experiences Shared by <br />
                    Our <em>Valued</em> Members
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Business leaders, creators and influencers trust us with their homes and personal tasks so they can focus on their work, their passions, and their time together.
                </p>
            </div>

            {/* Desktop: logos left, testimonial right */}
            <div className="flex flex-col lg:flex-row items-start lg:items-top justify-between gap-10 border border-gray-200 p-6">
                {/* Left Section — Heading + Logos */}
                <div className="flex flex-col justify-start lg:w-1/2">
                    <p className="text-gray-500 text-sm tracking-widest mb-4 text-center lg:text-left mt-0">
                        ALSO FEATURED IN
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8">
                        {logos.map((logo, index) => (
                            <img key={index} src={logo.src} alt={logo.alt} className="h-12 w-auto" />
                        ))}
                    </div>
               

            </div>

            {/* Right Section — Testimonial Carousel */}
            <div className="lg:w-1/2 text-center lg:text-left lg:border-l lg:border-gray-200 lg:pl-6">
                <blockquote className="text-2xl text-gray-600 mb-4 min-h-[120px] transition duration-500">
                    {testimonials[current].text}
                </blockquote>
                <p className="text-sm text-gray-500 mb-6">{testimonials[current].author}</p>

                {/* Carousel dots */}
                <div className="flex justify-center lg:justify-start space-x-3">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`w-3 h-3 rounded-full transition ${index === current ? 'bg-black' : 'bg-gray-300'
                                }`}
                            onClick={() => setCurrent(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
        </section >
    );
};

export default Carousel;
