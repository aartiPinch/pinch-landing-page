'use client';

import { useState, useEffect, useRef } from 'react';
import SparkleIcon from './SparkleIcon';

const items = [
    { src: '/home-cleaning.png', label: 'Home Cleaning & Repairs' },
    { src: '/errands.png', label: 'Errands & Deliveries' },
    { src: '/gifts.png', label: 'Gifts & Surprises' },
    { src: '/events.png', label: 'Event Planning' },
    { src: '/travel.png', label: 'Travel & Bookings' },
    { src: '/relocation.png', label: 'Relocation Help' },
    { src: '/health.png', label: 'Health & Wellness' },
    { src: '/family.png', label: 'Family Assistance' },
];

export default function LynnCarousel() {
    const [currentIndex, setCurrentIndex] = useState(items.length); // middle clone
    const [isMobile, setIsMobile] = useState(false);
    const carouselRef = useRef(null);
    const transitionDuration = 500; // ms

    // Detect mobile screen
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Auto scroll every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => handleNext(), 3000);
        return () => clearInterval(interval);
    }, [currentIndex, isMobile]);

    const handlePrev = () => setCurrentIndex(prev => prev - 1);
    const handleNext = () => setCurrentIndex(prev => prev + 1);

    const carouselItems = [...items, ...items, ...items]; // cloned for circular effect

    const translatePercentage = isMobile ? currentIndex * 100 : currentIndex * 25;
    const itemWidthClass = isMobile ? 'w-full flex-shrink-0' : 'w-1/4 flex-shrink-0';

    // Circular reset
    useEffect(() => {
        const handleTransitionEnd = () => {
            if (currentIndex >= items.length * 2) {
                carouselRef.current.style.transition = 'none';
                setCurrentIndex(items.length);
                requestAnimationFrame(() => {
                    carouselRef.current.style.transition = `transform ${transitionDuration}ms`;
                });
            }
            if (currentIndex <= items.length - 1) {
                carouselRef.current.style.transition = 'none';
                setCurrentIndex(items.length + currentIndex);
                requestAnimationFrame(() => {
                    carouselRef.current.style.transition = `transform ${transitionDuration}ms`;
                });
            }
        };

        const node = carouselRef.current;
        node.addEventListener('transitionend', handleTransitionEnd);
        return () => node.removeEventListener('transitionend', handleTransitionEnd);
    }, [currentIndex]);

    return (
        <div id="services" className="relative w-full overflow-hidden py-6">
            <div
                ref={carouselRef}
                className={`flex ${isMobile ? '' : 'gap-4'} transition-transform duration-500`}
                style={{ transform: `translateX(-${translatePercentage}%)` }}
            >
                {carouselItems.map((item, idx) => (
                    <div key={idx} className={`${itemWidthClass} relative rounded-xl overflow-hidden`}>
                        <img src={item.src} alt={item.label} className="w-full aspect-square object-cover" />

                        {/* Sparkle Icon top-right */}
                        <div className="absolute top-2 right-2">
                            <SparkleIcon />
                        </div>

                        {/* Label */}
                        <div className="absolute bottom-2 left-2 right-2 bg-[#FFAD4A]/20 backdrop-blur-sm p-2 rounded">
                            <p className="text-white font-semibold text-center tracking-[0.8px] font-neue-only" style={{ fontSize: '16px' }}>
                                {item.label}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation buttons */}
            <button
                onClick={handlePrev}
                className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md text-white text-xl p-2 rounded-full transition hover:bg-white/30"
            >
                ‹
            </button>
            <button
                onClick={handleNext}
                className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md text-white text-xl p-2 rounded-full transition hover:bg-white/30"
            >
                ›
            </button>


        </div>
    );
}
