'use client'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SideNavbar from '../components/Sidenavbar';
import ScrollableCards from '../components/ScrollableCards';
import FounderNoteSection from '../components/Founder';
import { useState, useEffect, useRef } from 'react';
import Carousel from '../components/Carousel';

export default function HomePage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [submissionMessage, setSubmissionMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    const services = [
        {
            title: 'Home Management & Maintenance',
            description:
                'We take care of every detail, so you can focus on what truly matters.',
            tags: [
                'Restaurant Booking',
                'Spa Appointment',
                'Organize Home',
            ],
            image: '/home1.png'
        },
        {
            title: 'Lifestyle & Personal Assistance',
            description: 'Everyday lifestyle support to save time and simplify life.',
            tags: [
                'Flight Booking',
                'Visa Help',
                'Hotel Reservation',
            ],
            image: '/lifestyle.png'
        },
        {
            title: 'Events & Celebrations',
            description:
                'From returns to daily pick-ups, Lynn handles your to-dos with quiet efficiency.',
            tags: ['Package Returns', 'Package Returns', 'Grocery Delivery'],
            image: '/events1.png'
        },
        {
            title: 'Travel & Leisure',
            description:
                'Lynn arranges trusted professionals for cleaning, repairs, and maintenance to fit your schedule.',
            tags: ['Home Cleaning', 'Plumbing Repair', 'Electrical Fix'],
            image: '/travel.png'
        },
        {
            title: 'Health & Wellness',
            description:
                'Lynn finds, compares, and confirms the best verified vendors, ensuring quality and value every time.',
            tags: ['Vendor Search', 'Price Comparison', 'Contract Handling'],
            image: '/health.png'
        },

        {
            title: 'Education & Learning',
            description:
                'Lynn curates thoughtful gifts and manages every detail from selection to delivery with care.',
            tags: ['Gift Ideas', 'Corporate Gifting', 'Same-Day Delivery',],
            image: '/education.png'
        },
        {
            title: 'Errands & Deliveries',
            description:
                'Lynn plans, organizes, and coordinates every detail so your special moments unfold effortlessly.',
            tags: ['Venue Shortlisting', 'Catering Setup', 'Guest Coordination'],
            image: '/errands.png',
        },

        {
            title: 'Home & Lifestyle Curation',
            description:
                'Lynn manages confirmations, tracks updates, and handles refunds to keep every detail complete.',
            tags: ['Refund Tracking', 'Delivery Update', 'Booking Reminder'],
            image: '/homecuration.png'
        },
    ];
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
            title: 'Meet your Lifestyle Manager',
            description:
                "Drop in a query and we’ll schedule a call to understand your needs. If it feels right, we’ll connect you with your Lifestyle Manager to get started.",
        },
        {
            title: 'Hand Over Your To-Dos',
            description:
                'Give that long overdue to-do list to your Lifestyle Manager, along with any aspirational tasks you’ve been longing to get to but haven’t quite managed yet. ',
        },
        {
            title: 'Get A Single Bill',
            description:
                'A simple subscription model, with all transactions handled on your behalf, consolidating services and purchases into a single clear monthly bill. ',
        },
        {
            title: 'Pay Monthly',
            description:
                'The subscription fee is prepaid. Any additional expenses are billed on actuals and are managed from your advances, keeping it simple and seamless.',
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
        const minSwipeDistance = 50; // minimum distance to be considered swipe
        if (Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                // Swipe Left -> next slide
                setCurrentSlide((prev) => (prev + 1) % testimonials.length);
            } else {
                // Swipe Right -> prev slide
                setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
            }
        }
    };

    // Ref for form scroll
    const formRef = useRef(null);

    // Scroll to form handler
    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true); // start loader
        setSubmissionMessage(''); // clear old message

        const formDataObj = { name, email, phone, message };

        try {
            const response = await fetch(
                'https://script.google.com/macros/s/AKfycbyVvAdTKaOai2wssy40g0hPRObEmxCCkXKOE-egB_7FqBANffO1sKh7g7xDjmqAcafwNw/exec',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'text/plain;charset=utf-8',
                    },
                    body: JSON.stringify(formDataObj),
                }
            );

            const responseText = await response.text();

            let result;
            try {
                result = JSON.parse(responseText);
            } catch {
                result = { status: 'success' }; // fallback if no JSON
            }

            if (result.status === 'success') {
                setName('');
                setEmail('');
                setPhone('');
                setMessage('');
                setIsSuccess(true);
                setSubmissionMessage('✅ Your request has been submitted successfully.');
            } else {
                setIsSuccess(false);
                setSubmissionMessage('⚠️ Failed to submit the form. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setIsSuccess(false);
            setSubmissionMessage('⚠️ There was an error submitting the form. Please try again.');
        }

        setIsSubmitting(false); // end loader

        // Clear message after 5 seconds
        setTimeout(() => setSubmissionMessage(''), 5000);
    };

    return (
        <main className="min-h-screen bg-white relative">
            {/* Hide Navbar on mobile */}
            <div className="hidden md:block">
                <SideNavbar />
            </div>
            {/* Page content shifted to the right to avoid overlapping the sidebar */}
            <div className="w-full md:ml-[20vw] md:w-[80vw] px-[5px] md:px-[1px]">

                <Navbar />

                {/* HERO / FORM SECTION */}
                <div ref={formRef} className="max-w-6xl mx-auto px-6 py-10">
                    {/* Stack content vertically on desktop and mobile */}
                    <div className="flex flex-col items-left gap-10">
                        {/* Heading + Subtext */}
                        <div className="text-left max-w-3xl">
                            <h1 className="text-xl md:text-4xl font-serif text-gray-900 leading-tight">
                                The Calm Intelligence<br />behind
                                <span className="begum italic"> Effortless Living</span>
                            </h1>

                            <p className="font-neue-color">
                                Meet Lynn — your AI-powered digital concierge <br /> that listens, learns, and lightens your life.
                            </p>
                        </div>

                        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl">
                            <div
                                className="w-full h-[400px] md:h-[500px] bg-cover bg-center relative"
                                style={{
                                    backgroundImage: 'url("/form-bg.png")',
                                }}
                            >
                                {/* Form Overlay */}
                                <div className="absolute top-1/2 right-6 md:right-12 left-1/2 transform -translate-y-1/2 -translate-x-1/2 md:translate-x-0 bg-black/35 backdrop-blur-md rounded-2xl p-6 md:p-8 max-w-sm w-full">
                                    <h2 className="font-neue-only text-white text-sm font-semibold mb-4 text-center md:text-left tracking-[0.1em]">
                                        Begin Your Conversation with Lynn
                                    </h2>
                                    <form onSubmit={handleFormSubmit} className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Full name"
                                            value={name}
                                            onChange={(e) => {
                                                const input = e.target.value;
                                                if (/^[a-zA-Z\s]*$/.test(input)) setName(input);
                                            }}
                                            className="font-neue-only w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            required
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="font-neue-only w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            required
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Phone Number (WhatsApp Preferred)"
                                            value={phone}
                                            onChange={(e) => {
                                                const input = e.target.value;
                                                if (/^\d{0,10}$/.test(input)) setPhone(input);
                                            }}
                                            className="font-neue-only w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            required
                                        />
                                        <textarea
                                            placeholder="Tell us what you need help with..."
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            className="font-neue-only w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            rows="3"
                                            required
                                        />
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className={`font-neue-only w-full bg-black text-white py-2 rounded-md font-medium transition ${isSubmitting ? 'opacity-60 cursor-not-allowed' : 'hover:bg-gray-800'
                                                }`}
                                        >
                                            {isSubmitting ? 'Submitting...' : 'Get Smart Assistance'}
                                        </button>
                                    </form>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                {/* ------------------------------What Lynn Takes Care Of------------------------------ */}
                <div className="max-w-6xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
                    {/* Left side - heading */}
                    <div className="md:w-5/12 text-left">
                        <h2 className="text-xl md:text-3xl font-semibold text-gray-900 max-w-xl">
                            What Lynn Takes Care Of
                        </h2>
                    </div>

                    {/* Right side - paragraph + button */}
                    <div className="md:w-5/12 text-right">
                        <p className="font-neue-color">
                            From everyday errands to exceptional moments — Lynn<br /> listens, understands, and gets it done gracefully.
                        </p>
                        <button
                            onClick={scrollToForm}
                            className="mt-6 bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
                        >
                            Get a Quote
                        </button>
                    </div>
                </div>

                {/*--------------------------- Grid Layout----------------------------- */}
                <div className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, index) => {
                        const rowIndex = Math.floor(index / 2);
                        const isRightImage = rowIndex % 2 === 0; // even rows -> image right

                        return (
                            <div
                                key={index}
                                className={`
          bg-gray-50 
          rounded-2xl 
          shadow-sm 
          hover:shadow-md 
          transition 
          overflow-hidden 
          flex 
          flex-col 
          lg:flex-row ${isRightImage ? 'lg:flex-row-reverse' : 'lg:flex-row'}
          ml-[5px]
        `}
                            >
                                {/* Image (only visible on desktop) */}
                                {service.image && (
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className=" hidden lg:block w-[251.5px] h-[251.5px] object-cover rounded-xl shadow-sm"
                                    />
                                )}

                                {/* Text Content */}
                                <div
                                    className={`p-4 flex flex-col lg:w-1/2 ${isRightImage ? "mr-2.5" : "ml-2.5"
                                        }`} // margin left if image left, margin right if image right
                                >
                                    <h3 className="text-base font-semibold text-gray-900">
                                        {service.title}
                                    </h3>
                                    <p className="font-neue-only text-gray-600 mt-2 flex-grow">{service.description}</p>

                                    {/* Scrollable & Auto-Scrolling Tags */}
                                    <div className="relative overflow-x-auto whitespace-nowrap mt-4 py-1 scroll-smooth scrollbar-thin">
                                        <div className="flex gap-2 w-max animate-scroll-right hover:[animation-play-state:paused]">
                                            {[...service.tags, ...service.tags].map((tag, idx) => (
                                                <span
                                                    key={idx}
                                                    className="font-neue-only inline-block text-sm bg-white border border-gray-200 rounded-full px-3 py-1 text-gray-700 hover:bg-gray-100 transition"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        );
                    })}
                </div>



                {/* -------------------------------How It Works to ------------------------- */}

                <section className="max-w-6xl mx-auto px-6 py-10">
                    {/* Top full-width heading + text + button */}
                    <div className="text-center lg:text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
                            How It Works to <span className="begum italic">Simplify Your Life</span>
                        </h2>
                        <p className="  font-neue-only mt-4 text-gray-600 max-w-2xl mx-auto lg:text-center">
                            We combine precision, discretion, and premium service to bring your
                            requests to life. Every detail is managed carefully so you can focus
                            on what truly matters.
                        </p>




                        <button
                            onClick={scrollToForm}
                            className="mt-6 mb-6 bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
                        >
                            Get Membership
                        </button>
                    </div>

                    {/* Accordion + Image layout */}
                    <div className="flex flex-col lg:flex-row items-start gap-10 border border-gray-200 p-4">
                        {/* Left: Big Image */}
                        <div className="lg:w-1/2 w-full flex justify-center items-center">
                            <video
                                className="w-full h-[250px] sm:h-[200px] md:h-[400px] lg:h-[500px] object-cover rounded-xl shadow-md"
                                autoPlay
                                loop
                                muted
                                playsInline
                            >
                                <source src="/lm.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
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


                {/* ------------------------------Personal concierge Solutions for Individuals & Families------------------------------ */}
                <div className="w-full mb-12">
                    {/* Outer full-width container for the borders */}
                    {/* <div className="border-t border-b border-gray-200 w-full"> */}
                    {/* Inner centered content */}
                    <div
                        className="
                max-w-6xl 
                mx-auto 
                flex 
                flex-col 
                md:flex-row 
                justify-between 
                items-center 
                md:items-start 
                gap-12 
                py-10 
                px-6 
                md:px-12
            "
                    >
                        {/* Left side - heading */}
                        <div className="md:w-5/12 text-left">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
                                Personal concierge Solutions{" "}
                                <span className="begum italic">Individuals & Families</span>
                            </h2>
                        </div>

                        {/* Right side - paragraph + button */}
                        <div className="md:w-5/12 text-right">
                            <p className="font-neue-color mt-4 md:mt-0 text-gray-600">
                                From daily errands to exclusive lifestyle services we
                                <br />
                                handle the details so you can focus on living better.
                            </p>
                            <button
                                onClick={scrollToForm}
                                className="font-neue-only mt-6 bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
                            >
                                Get a Quote
                            </button>
                        </div>
                    </div>
                    {/* </div> */}
                </div>

                {/* ------------------------------founder section ------------------------------ */}
                <FounderNoteSection />

                {/* --------------For the lives That never stop--------------- */}
                <ScrollableCards />

                {/* ------------------------------ Carousel SECTION ------------------------------ */}
                <Carousel />

                <Footer scrollToForm={scrollToForm} />
            </div>
        </main >
    );
}
