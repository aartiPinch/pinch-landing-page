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
                    <h1 className="h1-custom">
                        The Calm Intelligence<br />
                        Behind
                        <span className="h1-italic"> Effortless Living</span>
                    </h1>

                    <p className="p-neue">
                        Meet Lynn — your AI-powered digital concierge <br />that listens, learns, and lightens your life. </p>
                </div>


                {/* ---------------- Video Section ---------------- */}
                <section className="relative w-full my-16">
                    {/* Desktop / Tablet Video */}
                    <div className="relative w-full overflow-hidden shadow-lg hidden sm:block">
                        <video
                            className="w-screen h-[250px] sm:h-[300px] md:h-[500px] lg:h-[608px] object-cover rounded-2xl"
                            autoPlay
                            loop
                            muted
                            // controls
                            playsInline
                        >
                            <source src="/hero-desktop.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>

                        {/* Overlay + Button */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 font-bold">
                            <a
                                href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto"
                            >
                                {/* <button
                                    className="bg-[#0D0D0D] px-6 py-[14px] rounded-[12px] hover:bg-[#1a1a1a] transition"
                                    style={{ width: 'fit-content', minWidth: '200px' }}
                                >
                                    <span className="flex items-center text-[14px] sm:text-[16px] leading-[20px] tracking-[0.2px] font-bold">
                                        <span className="text-white font-bold">Get Smart&nbsp;</span>
                                        <span
                                            className="bg-clip-text text-transparent"
                                            style={{
                                                backgroundImage:
                                                    'radial-gradient(110.75% 3169.87% at 1.4% 42.5%, #FFFFFF 0%, #FFAD4A 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                fontWeight: 900,
                                                fontSize: '16px',
                                            }}
                                        >
                                            Assistance
                                        </span>
                                    </span>
                                </button> */}
                            </a>
                        </div>
                    </div>

                    {/* Mobile Video */}
                    <div className="relative w-full overflow-hidden shadow-lg block sm:hidden">
                        <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden">
                            <video
                                className="absolute top-0 left-0 w-full h-full object-cover"
                                autoPlay
                                loop
                                muted
                                // controls
                                playsInline
                            >
                                <source src="/hero-mobile.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>

                            {/* Overlay + Button */}
                            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 font-bold">
                                <a
                                    href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                </a>
                            </div>
                        </div>
                    </div>
                </section>


                <div className="flex justify-center -mt-[25px] mb-[30px] px-4 sm:px-0">
                    <a
                        href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto"
                    >
                        <button
                            className="bg-[#0D0D0D] py-[14px] rounded-[12px] hover:bg-[#1a1a1a] transition w-full sm:w-auto"
                            style={{ minWidth: '200px' }}
                        >
                            <span className="flex items-center justify-center text-[14px] sm:text-[16px] leading-[20px] tracking-[0.2px] font-bold">
                                <span className="text-white font-bold">Get Smart&nbsp;</span>
                                <span
                                    className="bg-clip-text text-transparent"
                                    style={{
                                        backgroundImage:
                                            'radial-gradient(110.75% 3169.87% at 1.4% 42.5%, #FFFFFF 0%, #FFAD4A 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        fontWeight: 900,
                                        fontSize: '16px',
                                    }}
                                >
                                    Assistance
                                </span>
                            </span>
                        </button>
                    </a>
                </div>




                {/* ---------------- Lynn Takes Care of It All Quietly ---------------- */}
                <div className="max-w-6xl mx-auto px-0 md:px-0 mb-12 flex flex-col gap-6">
                    {/* Row 1: Left and Right Text */}
                    <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-center">
                        {/* Left text */}
                        <div className="md:w-6/12 text-center md:text-left">
                            <h1 className="h1-custom">
                                Lynn Takes Care <br /> of It All Quietly.
                            </h1>
                        </div>

                        {/* Right text */}
                        <div className="md:w-6/12 flex flex-col items-center md:items-end text-center md:text-right">
                            <p className="p-neue">
                                Just tell Lynn what you need. <br /> From home chores to personal errands,<br /> it’s handled smoothly and on time.
                            </p>
                        </div>
                    </div>

                    {/* <div className="w-full mt-10 px-[10px] flex justify-center sm:justify-end">
                        <a
                            href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto"
                        >
                            <button
                                className="bg-black text-white py-[11px] sm:py-3 rounded-[15px] hover:bg-gray-800 transition font-bold w-full sm:w-auto"
                                style={{ width: '100%', maxWidth: '100%', minWidth: '200px', margin: '1 10px' }}

                            >
                                Request Assistance
                            </button>
                        </a>
                    </div> */}
                    <div className="flex justify-center sm:justify-end mb-[30px] px-4 sm:px-0" style={{ marginTop: '12px' }}>
                        <a
                            href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto"
                        >
                            <button
                                className="bg-[#0D0D0D] py-[14px] rounded-[12px] hover:bg-[#1a1a1a] transition w-full sm:w-auto"
                                style={{ minWidth: '200px' }}
                            >
                                <span className="flex items-center justify-center text-[18px] sm:text-[16px] leading-[20px] tracking-[0.2px] font-bold">
                                    <span className="text-white font-bold">Request Assistance</span>

                                </span>
                            </button>
                        </a>
                    </div>

                </div>




                <LynnCarousel />

                {/* ---------------- How It Works Section ---------------- */}
                <section className="w-full px-0 sm:px-0 py-10">
                    <div id="works" className="text-center mb-10">
                        <h1 className="h1-custom">Life, Simplified in Three Steps</h1>
                    </div>

                    <div className="flex flex-col lg:flex-row items-start gap-10 w-full">
                        {/* Left: Video */}
                        <div className="flex justify-center items-center w-full lg:w-[60%]">
                            <video
                                className="w-full h-[250px] sm:h-[200px] md:h-[400px] lg:h-[500px] object-cover rounded-xl shadow-md"
                                autoPlay
                                loop
                                muted
                                playsInline
                            // controls
                            >
                                <source src="/life1.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>

                        {/* Right: Accordion */}
                        <div className="flex flex-col w-full lg:w-[40%]">
                            <div className="text-left divide-y divide-gray-200 border border-gray-200 w-full">
                                {steps.map((step, index) => (
                                    <div key={index}>
                                        <button
                                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                            className="w-full flex justify-between items-center p-5 cursor-pointer text-left"
                                        >
                                            <span className="begum text-gray-900 text-lg">{step.title}</span>
                                            <span className="text-gray-500 text-lg">{openIndex === index ? '−' : '+'}</span>
                                        </button>

                                        {openIndex === index && (
                                            <div className="px-5 pb-5 p-neue">{step.description}</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>





                {/* ---------------- Calm. Fast. Reliable. ---------------- */}

                <div className="max-w-6xl mx-auto px-0 md:px-0 mb-12 flex flex-col gap-6">
                    {/* Row 1: Left and Right Text */}
                    <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-center">
                        {/* Left text */}
                        <div className="md:w-6/12 text-center md:text-left">
                            <h1 className="h1-custom">
                                Calm. Fast. Reliable.
                            </h1>
                        </div>

                        {/* Right text */}
                        <div className="md:w-6/12 flex flex-col items-center md:items-end text-center md:text-right">
                            <p className="p-neue">
                                Lynn is not just another AI tool it’s your personal <br />assistant that understands, and acts instantly.<br />
                                Every request feels easy, every response feels human
                            </p>
                        </div>
                    </div>

                    {/* Row 2: Button (independent) */}
                    <div className="flex justify-center sm:justify-end mt-[35px] mb-[30px] px-4 sm:px-0">
                        <a
                            href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto"
                        >
                            <button
                                className="bg-[#0D0D0D] py-[14px] rounded-[12px] hover:bg-[#1a1a1a] transition w-full sm:w-auto"
                                style={{ minWidth: '200px' }}
                            >
                                <span className="flex items-center justify-center text-[18px] sm:text-[16px] leading-[20px] tracking-[0.2px] font-bold">
                                    <span className="text-white font-bold">Request Assistance</span>

                                </span>
                            </button>
                        </a>
                    </div>



                </div>
                {/* Founder Section */}
                <LynnFounder />
                <LynnFooter />
            </div>
        </main >
    );
}
