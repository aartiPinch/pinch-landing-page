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
        text: "I travel 15 days a month, and coming back to a home that’s in order is the comfort I can’t put a price on.",
        author: "CXO, Gurgaon",
    },
    {
        text: "From groceries to travel to birthday planning, everything is done by my Lifestyle Manager. I just show up for the moments that matter.",
        author: "Public Figure, Delhi",
    },

    {
        text: "Managing two homes while running a business felt impossible. Kudos to my Lifestyle Manager at Pinch, my personal to-dos now simply get done.",
        author: "Consultant, Bangalore & Pune",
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
                <p className="font-neue-color text-gray-600 max-w-2xl mx-auto">
                    Business leaders, creators and influencers trust us with their homes and personal tasks so they can focus on their work, their passions, and their time together.
                </p>
            </div>

            {/* Main section */}
            <div className="flex flex-col lg:flex-row items-start justify-between gap-10 border border-gray-200 p-6">
                {/* Left Section */}
                <div className="flex flex-col justify-start lg:w-1/2">
                    <p className="font-neue-color text-gray-500 text-sm tracking-widest mb-4 text-center lg:text-left">
                        ALSO FEATURED IN
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8">
                        {logos.map((logo, index) => (
                            <img key={index} src={logo.src} alt={logo.alt} className="h-12 w-auto" />
                        ))}
                    </div>
                </div>

                {/* Right Section — Scrollable Testimonials */}
                <div className="lg:w-1/2 text-center lg:text-left lg:border-l lg:border-gray-200 lg:pl-6 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                    <blockquote className="font-neue-only text-xl text-gray-600 mb-4 min-h-[120px] transition duration-500">
                        {testimonials[current].text}
                    </blockquote>
                    <p className="font-neue-color text-sm text-gray-500 mb-6">{testimonials[current].author}</p>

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
        </section>

    );
};

export default Carousel;
