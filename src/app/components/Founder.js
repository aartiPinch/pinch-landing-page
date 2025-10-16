'use client';

import { useState, useRef, useEffect } from 'react';

export default function FounderNoteSection() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [openIndex, setOpenIndex] = useState(0); // Default open Lynn Subscription
    const containerRef = useRef(null);
    const [lineHeight, setLineHeight] = useState(0);

    useEffect(() => {
        if (containerRef.current) {
            setLineHeight(containerRef.current.offsetHeight);
        }

        const handleResize = () => {
            if (containerRef.current) {
                setLineHeight(containerRef.current.offsetHeight);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const pinchSubscription = [
        {
            title: 'Lynn Subscription',
            description:
                'Enjoy seamless living through intelligent orchestration. With one simple plan, Lynn manages recurring chores, appointments, and lifestyle needs — from home maintenance and wellness to errands and events. AI in action: Lynn learns your preferences, predicts what’s next, schedules automatically, and coordinates with the right professionals so life simply feels lighter.',
        },
        {
            title: 'One-time Requests',
            description: 'Expanded services including housekeeping and personal assistance.',
        },
        {
            title: 'Lifestyle Assistance',
            description: 'All-inclusive services including relocation and lifestyle management.',
        },
        {
            title: 'Home Care & Coordination',
            description: 'All-inclusive services including relocation and lifestyle management.',
        },
    ];

    const shortText = `Dear Reader,

If there’s one truth I’ve learned, it’s that our most precious currency isn’t money, it’s time. Yet so often, we spend it on things that don’t really need us. Booking a service, chasing a vendor, figuring out logistics, or tackling that endless list of errands, it feels harmless to do them ourselves. But each of these interruptions steals from our rhythm. They look small, but they accumulate.
 
Scientists have a name for this: micro-stress. Tiny, repeated strains that push our body into a constant state of low-grade alertness. Over weeks and months, micro-stress builds into something measurable, what’s called an allostatic load. And it’s this sustained load that’s now known to contribute to lifestyle diseases: hypertension, diabetes, anxiety, even heart conditions. In other
`;

    const remainingText = `  words In other words, those “five-minute tasks” are not just costing us time; they are quietly costing us health.
 
That’s why Pinch exists. Not as a luxury, but as leverage. To lower the noise. To give you back bandwidth. To help you reclaim time for the big conversations, the meaningful work, and the people who matter most. Sometimes, it’s as simple as an extra hour for dinner with family, or for yourself, to rest, to reset, to breathe.
 
I use this service not because I can’t do these things, but because I shouldn’t have to. The real test of how we live isn’t how much we can carry, but how much we can let go. Delegation isn’t a weakness, it’s wisdom. Done well, it multiplies capacity and, more importantly, lightens the load that weighs on both mind and body.
 
So here’s my nudge: try it. Hand over the errands that drain you. Notice what it feels like when you’re not pulled into the small stuff. I think you’ll discover that the true luxury isn’t the service itself, but the time, focus, and health it gives back to you.
 
Because in the end, our best ideas, our best work, and our best moments rarely come from being busy. They come from being free.
 `;


    return (
        <section
            className="max-w-6xl mx-auto px-6 py-10 border border-gray-200 relative"
            ref={containerRef}
        >

            {/* Continuous vertical line */}
            <div
                className="hidden lg:block absolute top-0 bg-gray-200 w-px"
                style={{
                    left: '50%',
                    height: `${containerRef.current ? containerRef.current.scrollHeight - 0 : 0}px`,
                    transform: 'translateX(-50%)',
                }}
            ></div>


            <div className="space-y-16 relative z-10">
                {/* ---------------- Corporate Concierge ---------------- */}
                <div className="flex flex-col lg:flex-row items-center gap-8 border-b border-gray-200 pb-10">
                    <div className="lg:w-1/2 w-full relative">
                        <img
                            src="/corporate-concierge.png"
                            alt="Section Image"
                            className="w-full max-h-[500px] rounded-xl object-cover"
                        />
                    </div>

                    <div className="lg:w-1/2 w-full flex flex-col justify-center lg:pl-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            <span className="begum italic">Well-being</span> At Home & Work
                        </h2>
                        <p className="font-neue-color text-gray-600 text-base space-y-4">
                            Modern life moves fast — Lynn helps you slow it down.
                            She understands how hard it can be to juggle home, work, and everything in between. That’s why she listens, learns, and handles life’s endless details with quiet precision.<br/>
                            From arranging home services to booking wellness sessions, coordinating errands, and planning experiences, Lynn ensures your days stay balanced and your routines flow smoothly.<br/>
                            Powered by AI and supported by Pinch’s trusted Lifestyle Managers, Lynn doesn’t just respond — she anticipates, learns your rhythm, and takes care of what matters before it even becomes a task.

                        </p>
                    </div>
                </div>

                {/* ---------------- Pinch Subscription ---------------- */}
                <div className=" flex flex-col lg:flex-row-reverse items-start gap-10 border-b border-gray-200 pb-10">
                    <div className="lg:w-1/2 w-full">
                        <img
                            src="/subscription.png"
                            alt="Pinch Concierge"
                            className="w-full max-h-[280px] rounded-xl object-cover"
                        />
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div className=" text-left divide-y divide-gray-200">
                            {pinchSubscription.map((step, index) => (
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
                                        <div className="font-neue-color px-5 pb-5 text-gray-600">{step.description}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ---------------- Founder Note ---------------- */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left: Image */}
                    <div className="lg:w-1/2 w-full">
                        <img
                            src="/founder.jpg"
                            alt="Founder Image"
                            className="w-full h-96 lg:h-[500px] rounded-xl object-cover"
                        />
                    </div>

                    {/* Right: Text */}
                    <div className="lg:w-1/2 w-full flex flex-col justify-start lg:pt-0">
                        {/* Heading */}
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                            A Note from our <span className="begum italic">founder</span>
                        </h2>

                        {/* Text with Read more */}
                        <p className="font-neue-color text-gray-600 text-l space-y-2 whitespace-pre-line leading-snug">
                            {shortText}
                            <span className="font-neue-color inline">
                                {isExpanded && remainingText}
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="ml-1 font-semibold hover:underline"
                                    style={{ color: '#B24000' }}
                                >
                                    {isExpanded ? 'Read less' : '...Read more'}
                                </button>
                            </span>
                        </p>

                        {/* Always visible signature aligned with image height */}
                        <div className="mt-auto pt-4">
                            <p className="text-gray-900 begum italic text-lg">– Nitin</p>
                            <p className="font-neue-color text-gray-600 text-sm">Founder of Pinch</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
