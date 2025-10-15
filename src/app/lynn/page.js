'use client'

import LynnFooter from '../components/LynnFooter';
import SideNavbar from '../components/Sidenavbar';
import LynnFounder from '../components/LynnFounder';
import { useState, useEffect, useRef } from 'react';
import LynnCarousel from '../components/LynnCrousel';
import LynnNavbar from '@/app/components/LynnNavbar';

export default function Lynn() {

    const testimonials = [
        {
            quote: "Knowing my parents are taken care of back home lets me focus on my work abroad without worry.",
            author: "NRI from Singapore",
        },
        {
            quote: "Pinch Concierge made managing my family’s needs seamless and stress-free.",
            author: "Business Leader, Mumbai",
        },
        {
            quote: "I trust their team to handle everything at home so I can focus on growing my business.",
            author: "Influencer, Delhi",
        },
    ];

    const [openIndex, setOpenIndex] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0);

    const steps = [
        {
            title: 'Chat with Lynn on WhatsApp',
            description:
                "Say what you need no forms or apps.",
        },
        {
            title: 'Lynn Finds the Best Option',
            description:
                'Backed by Pinch’s trusted concierge network.',
        },
        {
            title: 'Relax It’s Done',
            description:
                'Your task is handled with care and speed.',
        },
    ];

    // Auto-slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % testimonials.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    // Swipe handling
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    const handleTouchStart = (e) => {
        touchStartX.current = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
        touchEndX.current = e.changedTouches[0].screenX;
        handleSwipeGesture();
    };

    const handleSwipeGesture = () => {
        const deltaX = touchStartX.current - touchEndX.current;
        const minSwipeDistance = 50;
        if (Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                setCurrentSlide((prev) => (prev + 1) % testimonials.length);
            } else {
                setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
            }
        }
    };

    return (
        <main className="min-h-screen bg-white flex">
            {/* Sidebar - fixed 20% width */}
            <aside className="hidden md:block md:w-[20%] fixed top-0 left-0 h-full border-r border-gray-200 bg-white z-20 overflow-y-auto">
                <SideNavbar />
            </aside>

            {/* Main content - 80% width */}
            <div className="w-full md:ml-[20%] md:w-[80%] px-4 md:px-8 overflow-x-hidden">
                <LynnNavbar />
                <div className="text-left max-w-3xl mt-12 mx-3 sm:mx-0">
                    <h1 className="text-[48px] font-[450] leading-[56px] tracking-[-1%] font-testuale text-gray-900">
                        The Calm Intelligence<br />
                        behind
                        <span className="begum italic"> Effortless Living</span>
                    </h1>

                    <p className="mt-4 text-gray-600 text-base font-medium leading-6 tracking-[0.2px] max-w-[440px]">
                        Meet Lynn, your AI-powered personal concierge from Pinch
                        designed to take care of daily tasks, errands, and bookings so you can focus on what truly matters.
                    </p>
                </div>


                {/* ---------------- Video Section ---------------- */}
                <section className="relative w-full my-16">
                    {/* Video */}
                    <div className="relative w-full overflow-hidden shadow-lg rounded-2xl md:max-w-6xl md:mx-auto md:px-12">
                        <video
                            className="w-full h-[250px] sm:h-[400px] md:h-[500px] object-cover rounded-2xl"
                            autoPlay
                            loop
                            muted
                            playsInline
                        >
                            <source src="/your-video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>

                        {/* Overlay + Button */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                            <button className="bg-[#0D0D0D] px-6 py-[14px] rounded-[12px] hover:bg-[#1a1a1a] transition">
                                <span className="flex items-center text-[14px] leading-[20px] tracking-[0.2px]">
                                    <span className="text-white font-medium">Get Smart&nbsp;</span>
                                    <span
                                        className="bg-clip-text text-transparent font-bold"
                                        style={{
                                            backgroundImage: 'radial-gradient(110.75% 3169.87% at 1.4% 42.5%, #FFFFFF 0%, #FFAD4A 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        Assistance
                                    </span>
                                </span>
                            </button>
                        </div>

                    </div>
                </section>

                {/* ---------------- Lynn Takes Care of It All Quietly ---------------- */}
                <div className="max-w-6xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
                    {/* Left side - heading */}
                    <div className="md:w-6/12 text-left">
                        <h2 className="text-[48px] font-[450] leading-[56px] tracking-[-1%] font-testuale text-gray-900 max-w-[900px]">
                            Lynn Takes Care of It All Quietly.
                        </h2>
                    </div>

                    {/* Right side - paragraph + button */}
                    <div className="md:w-5/12 text-right">
                        <p className="mt-4 md:mt-0 text-gray-600 text-base font-medium leading-6 tracking-[0.2px] max-w-[414px] text-right font-sans">
                            Just tell Lynn what you need. <br /> From home chores to personal errands,<br /> it’s handled smoothly and on time.
                        </p>

                        <button className="mt-8 sm:mt-10 bg-black text-white px-6 py-3 rounded-[15px] hover:bg-gray-800 transition">
                            Request Assistance
                        </button>

                    </div>
                </div>
                <LynnCarousel />

                {/* ---------------- How It Works Section ---------------- */}
                <section className="max-w-6xl mx-auto px-0 sm:px-6 py-10">
                    <div className="text-center mb-10">
                        <h2 className="text-[48px] font-[450] leading-[56px] tracking-[-1%] font-testuale text-gray-900 max-w-full text-center mx-auto">
                            Life, Simplified in Three Steps
                        </h2>
                    </div>

                    <div className="flex flex-col lg:flex-row items-start gap-10 p-0 sm:p-4">
                        {/* Left: Image */}
                        <div className="lg:w-1/2 w-full flex justify-center items-center">
                            <img
                                src="/lynn.png"
                                alt="Pinch Concierge"
                                className="w-[251.5px] h-[251.5px] object-cover rounded-xl shadow-md"
                            />
                        </div>

                        {/* Right: Accordion */}
                        <div className="lg:w-1/2 w-full flex flex-col">
                            <div className="text-left divide-y divide-gray-200 border border-gray-200">
                                {steps.map((step, index) => (
                                    <div key={index}>
                                        <button
                                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                            className="w-full flex justify-between items-center p-5 cursor-pointer text-left"
                                        >
                                            <span className="begum text-gray-900 text-lg">{step.title}</span>
                                            <span className="text-gray-500 text-lg">
                                                {openIndex === index ? '−' : '+'}
                                            </span>
                                        </button>

                                        {openIndex === index && (
                                            <div className="px-5 pb-5 text-gray-600">{step.description}</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* ---------------- Calm. Fast. Reliable. ---------------- */}

                <div className="max-w-6xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
                    {/* Left side - heading */}
                    <div className="md:w-6/12 text-left">
                        <h2 className="text-[48px] font-[450] leading-[56px] tracking-[-1%] font-testuale text-gray-900 max-w-[900px]">
                            Calm. Fast. Reliable.<br />For Individuals & Families
                        </h2>
                    </div>

                    {/* Right side - paragraph + button */}
                    <div className="md:w-5/12 text-right">
                        <p className="mt-4 md:mt-0 text-gray-600 text-base font-medium leading-6 tracking-[0.2px] max-w-[414px] text-right font-sans">
                            Lynn is not just another AI tool it’s your personal assistant that understands, and acts instantly.<br />
                            Every request feels easy, every response feels human
                        </p>

                        <button className="mt-8 sm:mt-10 bg-black text-white px-6 py-3 rounded-[15px] hover:bg-gray-800 transition">
                            Request Assistance
                        </button>

                    </div>
                </div>
                {/* Founder Section */}
                <LynnFounder />
                <LynnFooter />
            </div>
        </main >
    );
}
