'use client'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SideNavbar from '../components/Sidenavbar';
import ScrollableCards from '../components/ScrollableCards';
import { useState, useEffect, useRef } from 'react';

export default function HomePage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [submissionMessage, setSubmissionMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const services = [
        {
            title: 'Home Management & Maintenance',
            description:
                'We take care of every detail, so you can focus on what truly matters.',
            tags: [
                'Refurbish Kitchen Cabinets',
                'Manage Home Deliveries',
                'Organize Home',
            ],
            image: '/home-management.png'
        },
        {
            title: 'Lifestyle & Personal Assistance',
            description: 'Everyday lifestyle support to save time and simplify life.',
            tags: [
                'Book a Chauffeur',
                'Buy Groceries',
                'Buy a Coffee Machine',
                'Schedule Dry Cleaning',
            ],
            image: '/lifestyle.png'
        },
        {
            title: 'Events & Celebrations',
            description:
                'Planning and executing memorable events and special occasions.',
            tags: [
                'Plan a Party',
                'Curate Party Menu',
                'Arrange Pet Services',
                'Decor Assistance',
            ],
            image: '/events.png'
        },
        {
            title: 'Travel & Leisure',
            description:
                'Complete travel planning and vookiing services.',
            tags: ['Plan a Trip', 'Book Flights', 'Book Hotels', 'Apply for a Visa'],
            image: '/travel.png'
        },
        {
            title: 'Health & Wellness',
            description:
                'Personal well-being and health-focues assistance.',
            tags: ['Recommend Physiotherapist', 'Book yoga Class', 'Source Nutraceutic'],
            image: '/health.png',
        },
        {
            title: 'Education & Learning',
            description:
                'Support for personal growth and family learning needs.',
            tags: ['Find a Tutor'],
            image: '/education.png'
        },
        {
            title: 'Errands & Deliveries',
            description:
                'Quick tasks and daily operational errands',
            tags: ['Pick-up a Package', 'Deliver Gifts'],
            image: '/enders.png'
        },
        {
            title: 'Home & Lifestyle Curation',
            description:
                'Sourcing and recommending products for a refined lifestyle',
            tags: ['Recommend dinning Tables', 'Buy a Coffee Machine'],
            image: '/curation.png'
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
                "Drop in a query and we'll schedule a call to understand your needs. If it feels right, we'll connect you with your Lifestyle Manager to get started.",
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
                'The subscription fee is prepaid. Any additional expenses are billed on actuals and are managed from your advances, keeping it simple and seamless. ',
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
            <SideNavbar />

            {/* Page content shifted to the right to avoid overlapping the sidebar */}
            <div className="ml-[20vw] w-[80vw]">
                <Navbar />

                {/* HERO / FORM SECTION */}
                <div ref={formRef} className="max-w-6xl mx-auto px-6 py-10">
                    {/* Stack content vertically on desktop and mobile */}
                    <div className="flex flex-col items-left gap-10">
                        {/* Heading + Subtext */}
                        <div className="text-left max-w-3xl">
                            <h1 className="text-xl md:text-5xl font-serif text-gray-900 leading-tight">
                                Your Personal Concierge<br />
                                <span className="begum italic">for a Seamless Life</span>
                            </h1>

                            <p className="mt-4 text-gray-600 text-lg">
                                From luxury travel to everyday errands,<br /> we handle it all with personalized care.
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
                                <div className="absolute top-1/2 right-6 md:right-12 transform -translate-y-1/2 bg-black/35 backdrop-blur-md rounded-2xl p-6 md:p-8 max-w-sm w-full">
                                    <h2 className="text-white text-lg font-semibold mb-4">Plan Your Experience</h2>
                                    <form onSubmit={handleFormSubmit} className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Full name"
                                            value={name}
                                            onChange={(e) => {
                                                const input = e.target.value;
                                                if (/^[a-zA-Z\s]*$/.test(input)) setName(input);
                                            }}
                                            className="w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            required
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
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
                                            className="w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            required
                                        />
                                        <textarea
                                            placeholder="Tell us what you need help with..."
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            className="w-full rounded-md p-3 bg-white/80 placeholder-gray-600 focus:outline-none"
                                            rows="3"
                                            required
                                        />
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className={`w-full bg-black text-white py-2 rounded-md font-medium transition ${isSubmitting ? 'opacity-60 cursor-not-allowed' : 'hover:bg-gray-800'
                                                }`}
                                        >
                                            {isSubmitting ? 'Submitting...' : 'Request Assistance'}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* ------------------------------Tailored Concierge Services------------------------------ */}
                <div
                    className="
                            w-full 
                            px-6 
                            md:px-12 
                            mb-12 
                            flex 
                            flex-col 
                            md:flex-row 
                            items-center 
                            md:items-start 
                            justify-between 
                            gap-12
                        "
                >
                    {/* Left side - heading */}
                    <div className="md:w-5/12 text-left">
                        <h2 className="text-2xl md:text-4xl font-semibold text-gray-900">
                            Tailored Concierge Services for{' '}
                            <span className="begum italic">Your Every Need</span>
                        </h2>
                    </div>

                    {/* Right side - paragraph + button */}
                    <div className="md:w-5/12 text-right">
                        <p className="mt-4 md:mt-0 text-gray-600">
                            From the everyday to the extraordinary,<br /> we handle every detail so you can
                            focus on<br /> what matters most.
                        </p>
                        <button
                            onClick={scrollToForm}
                            className="mt-6 bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
                        >
                            Get a Quote
                        </button>
                    </div>
                </div>


                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, index) => {
                        const rowIndex = Math.floor(index / 2); // 2 cards per row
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
        `}
                            >
                                {/* Image (only visible on desktop) */}
                                {service.image && (
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="hidden lg:block w-40 h-auto object-cover"
                                    />
                                )}

                                {/* Text Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 mt-2 flex-grow">{service.description}</p>

                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {service.tags.map((tag, idx) => (
                                            <span
                                                key={idx}
                                                className="text-sm bg-white border border-gray-200 rounded-full px-3 py-1 text-gray-700 hover:bg-gray-100 transition"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <section className="max-w-6xl mx-auto px-6 py-10">
                    {/* Top full-width heading + text + button */}
                    <div className="text-center lg:text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
                            How It Works to <span className="begum italic">Simplify Your Life</span>
                        </h2>
                        <p className="mt-4 text-gray-600 max-w-2xl mx-auto lg:text-center">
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
                    <div className="flex flex-col lg:flex-row items-start gap-10">
                        {/* Left: Big Image */}
                        <div className="lg:w-1/2 w-full">
                            <img
                                src="/video-thumbnail.png"
                                alt="Pinch Concierge"
                                className="w-full max-h-[280px] rounded-xl shadow-md object-cover"
                            />
                        </div>

                        {/* Right: Accordion */}
                        <div className="lg:w-1/2 w-full flex flex-col">
                            <div className="text-left divide-y divide-gray-200 border border-gray-200 rounded-lg">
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
                <div
                    className="
                            w-full 
                            px-6 
                            md:px-12 
                            mb-12 
                            flex 
                            flex-col 
                            md:flex-row 
                            items-center 
                            md:items-start 
                            justify-between 
                            gap-12
                        "
                >
                    {/* Left side - heading */}
                    <div className="md:w-5/12 text-left">
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
                            Personal concierge Solutions{' '}
                            <span className="begum italic">Individuals & Families</span>
                        </h2>
                    </div>

                    {/* Right side - paragraph + button */}
                    <div className="md:w-5/12 text-right">
                        <p className="mt-4 md:mt-0 text-gray-600">
                            From daily errands to exclusive lifestyle servies we<br /> handle the details so you can focus of living better.
                        </p>
                        <button
                            onClick={scrollToForm}
                            className="mt-6 bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
                        >
                            Get a Quote
                        </button>
                    </div>
                </div>

                <section className="max-w-6xl mx-auto px-6 py-10">
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                        {/* Left: Image */}
                        <div className="lg:w-1/2 w-full">
                            <img
                                src="/corporate-concierge.png"
                                alt="Section Image"
                                className="w-full max-h-[400px] rounded-xl shadow-md object-cover"
                            />
                        </div>

                        {/* Right: Text */}
                        <div className="lg:w-1/2 w-full flex flex-col justify-center">
                            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                                Your Heading Here
                            </h2>
                            <p className="text-gray-600 text-lg">
                                This is your paragraph text. You can explain your content here in a simple way. It will sit on the right side of the image on desktop and below the image on mobile.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ------------------------------Pinch subscription ------------------------------*/}
                <div className="flex flex-col lg:flex-row-reverse items-start gap-10">
                    {/* Right: Big Image */}
                    <div className="lg:w-1/2 w-full">
                        <img
                            src="/subscription.png"
                            alt="Pinch Concierge"
                            className="w-full max-h-[280px] rounded-xl shadow-md object-cover"
                        />
                    </div>

                    {/* left: Accordion */}
                    <div className="lg:w-1/2 w-full">
                        <div className="text-left divide-y divide-gray-200 border border-gray-200 rounded-lg">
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
                {/* ------------------------------founder section ------------------------------ */}
                <section className="max-w-6xl mx-auto px-6 py-10">
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                        {/* Left: Image */}
                        <div className="lg:w-1/2 w-full">
                            <img
                                src="/your-image.png"
                                alt="Section Image"
                                className="w-full max-h-[400px] rounded-xl shadow-md object-cover"
                            />
                        </div>

                        {/* Right: Text */}
                        <div className="lg:w-1/2 w-full flex flex-col justify-center">
                            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                                Your Heading Here
                            </h2>
                            <p className="text-gray-600 text-lg">
                                This is your paragraph text. You can explain your content here in a simple way. It will sit on the right side of the image on desktop and below the image on mobile.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ------------------------------ TESTIMONIALS SECTION ------------------------------ */}
                <section
                    className="max-w-3xl mx-auto px-6 py-5 text-center select-none"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <h2 className="text-3xl font-serif font-semibold mb-6">
                        Experiences Shared by Our <em>Valued</em> Members
                    </h2>
                    <p className="text-gray-600 mb-10 max-w-xl mx-auto">
                        Business leaders, creators and influencers trust us with their homes and personal tasks so they can focus on their work, their passions, and their time together.
                    </p>

                    <blockquote className="text-xl italic text-gray-900 mb-4 min-h-[120px]">
                        “{testimonials[currentSlide].quote}”
                    </blockquote>
                    <p className="text-sm text-gray-500 mb-6">{testimonials[currentSlide].author}</p>

                    {/* Dots */}
                    <div className="flex justify-center space-x-3 mb-10">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentSlide(idx)}
                                className={`w-3 h-3 rounded-full ${currentSlide === idx ? 'bg-black' : 'bg-gray-300'
                                    }`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>

                    {/* Logos */}
                    <div className="flex justify-center items-center space-x-8 mt-10 flex-wrap pl-8">
                        <img src="/business standard.svg" alt="Business Standard" className="h-12 w-auto" />
                    </div>
                </section>

                {/* --------------For the lives That never stop--------------- */}
<ScrollableCards />

                <Footer scrollToForm={scrollToForm} />
            </div>
        </main >
    );
}
