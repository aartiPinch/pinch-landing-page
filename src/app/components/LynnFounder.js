'use client';

import { useState, useRef, useEffect } from 'react';

export default function FounderNoteSection() {
    const [isExpanded, setIsExpanded] = useState(false);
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

    const shortText = `Dear Reader,

If there’s one truth I’ve learned, it’s that our most precious currency isn’t money, it’s time. Yet so often, we spend it on things that don’t really need us. Booking a service, chasing a vendor, figuring out logistics, or tackling that endless list of errands, it feels harmless to do them ourselves. But each of these interruptions steals from our rhythm. They look small, but they accumulate.
 
Scientists have a name for this: micro-stress. Tiny, repeated strains that push our body into a constant state of low-grade alertness. Over weeks and months, micro-stress builds into something measurable, what’s called an allostatic load. And it’s this sustained load that’s now known to contribute to lifestyle diseases: hypertension, diabetes, anxiety, even heart conditions. 
`;

    const remainingText = `  In other words, those “five-minute tasks” are not just costing us time; they are quietly costing us health.
 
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
            {/* Vertical line hitting border fully */}
            <div
                className="hidden lg:block absolute top-0 bg-gray-200 w-px"
                style={{
                    left: '50%',
                    height: `${lineHeight}px`,
                    transform: 'translateX(-50%)',
                }}
            ></div>

            <div className="flex flex-col lg:flex-row gap-8 relative z-10">
                {/* Left: Image */}
                <div className="lg:w-1/2 w-full">
                    <img
                        src="/founder.jpg"
                        alt="Founder"
                        className="w-full h-96 lg:h-[500px] rounded-xl object-cover"
                    />
                </div>

                {/* Right: Text */}
                <div className="lg:w-1/2 w-full flex flex-col justify-start">
                    <h2 className="text-[24px] font-[450] leading-[28px] tracking-[-1%] font-testuale text-gray-900 mb-4">
                        A Note from our <span className="begum italic">founder</span>
                    </h2>

                    <p className="font-neue-color whitespace-pre-line">
                        {shortText}
                        <span className="font-neue-color whitespace-pre-line">
                            {isExpanded && remainingText}
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="ml-1 font-medium hover:underline"
                                style={{ color: '#B24000' }}
                            >
                                {isExpanded ? 'Read less' : '...Read more'}
                            </button>
                        </span>
                    </p>

                    <div className="mt-auto pt-4">
                        <p className="text-gray-900 begum italic text-lg">– Nitin</p>
                        <p className="font-neue-color">Founder</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
