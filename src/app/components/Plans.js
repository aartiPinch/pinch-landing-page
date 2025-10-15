'use client';

import React from 'react';

export default function Plans() {
    const plans = [
        {
            title: 'Try Lynn',
            price: '₹499',
            validity: 'Validity 3 Days',
            description: 'Start small. Experience what intelligent assistance feels like.',
            features: [
                '1 Managed Task',
                'Dedicated Lifestyle Manager',
                'Smart AI Coordination',
            ],
        },
        {
            title: 'Get Started',
            price: '₹999',
            validity: 'Validity 7 Days',
            description:
                'Perfect for lighter weeks — Lynn manages up to 3 tasks seamlessly.',
            features: [
                '3 Managed Tasks',
                'All Task Tracking',
                'Priority Assistance',
                'Short-Term Lifestyle Support',
            ],
            // recommended: true, // mark 2nd card
        },
        {
            title: 'Level Up',
            price: '₹1,349',
            validity: 'Validity 14 Days',
            description:
                'Two weeks of calm. Lynn orchestrates your life across tasks and errands.',
            features: [
                '6 Managed Tasks',
                'Multi-Service Coordination',
                'Daily Progress Updates',
                'Extended Support',
            ],
        },
        {
            title: 'Lynn Premium',
            price: '₹1,799',
            validity: 'Validity 28 Days (Monthly)',
            description:
                'Continuous support for a month — your digital concierge, always on.',
            features: [
                '8 Managed Tasks',
                'Full Concierge Access',
                'Vendor & Event Management',
                'Ongoing Priority Support',
            ],
        },
    ];

    return (
        <section className="max-w-6xl mx-auto px-6 py-16 text-center select-none">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">
                Plans Designed <em>Around You</em>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-2 text-sm tracking-wide font-semibold">
                Quick Task Plans — Simple, flexible, and intelligent
            </p>
            <p className="text-gray-500 max-w-3xl mx-auto mb-12 text-sm">
                Lynn converts your requests into managed actions<br /> handled by trusted
                Lifestyle Managers.
            </p>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {plans.map((plan, index) => {
                    const isRecommended = plan.recommended;

                    return (
                        <div
                            key={index}
                            className={`flex flex-col justify-between border border-gray-200 rounded-2xl p-6 bg-white shadow-sm transition-all duration-300 group ${isRecommended
                                ? 'scale-105 shadow-xl border-gray-300'
                                : 'hover:scale-105 hover:shadow-xl hover:border-gray-300'
                                }`}
                        >
                            {/* Top */}
                            <div>
                                {isRecommended && (
                                    <div className="mb-3 text-xs font-semibold uppercase text-yellow-600 tracking-wider">
                                        Recommended
                                    </div>
                                )}
                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                    {plan.title}
                                </h3>
                                <p className="text-xl font-semibold text-gray-900">
                                    {plan.price}{' '}
                                    <span className="text-sm font-normal text-gray-500">
                                        {plan.validity}
                                    </span>
                                </p>
                                <p className="text-gray-600 text-sm mt-3 mb-6">
                                    {plan.description}
                                </p>

                                {/* Features */}
                                <ul className="space-y-3 text-left">
                                    {plan.features.map((feature, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center text-gray-800 text-sm"
                                        >
                                            <span className="text-yellow-500 mr-2">●</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Button */}
                            <button
                                className={`mt-8 py-3 rounded-full font-semibold transition-all duration-300 ${isRecommended
                                    ? 'bg-black text-white'
                                    : 'bg-gray-100 text-black group-hover:bg-black group-hover:text-white'
                                    }`}
                            >
                                Get Started
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
