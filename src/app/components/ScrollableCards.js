// components/ScrollableCards.jsx
import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const cardsData = [
    {
        img: "/1.png",
        title: "Entrepreneurs & Founders",
        desc: "Focus on building the future, we'll handle everything else that slows you down.",
    },
    {
        img: "/1.png",
        title: "Doctors, Lawyers, Executives",
        desc: "Long hours, longer to-do lists — we make sure your personal life runs as efficiently as your workday.",
    },
    {
        img: "/1.png",
        title: "Creators & Public Figures",
        desc: "From scheduling shoots to managing deliveries, we make your behind-the-scenes effortless.",
    },
    {
        img: "/1.png",
        title: "Doctors, Lawyers, Executives",
        desc: "Long hours, longer to-do lists — we make sure your personal life runs as efficiently as your workday.",
    },
];

export default function ScrollableCards() {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 300; // adjust based on card width
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className="max-w-6xl mx-auto px-6 py-12 relative">
            {/* Header */}
            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-serif font-semibold">
                    For the Lives That <br/> <em className="italic">Never Stop</em>
                </h2>
                <p className="font-neue-color mt-2 text-gray-600">
                    No matter your rhythm — we help you move through life with calm, control, and confidence.
                </p>
            </div>

            <div className="relative">
                {/* Left Arrow */}
                <button
                    onClick={() => scroll("left")}
                    className="absolute top-1/2 -left-3 transform -translate-y-1/2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70 z-10"
                >
                    <ChevronLeftIcon className="h-4 w-4" />
                </button>

                {/* Right Arrow */}
                <button
                    onClick={() => scroll("right")}
                    className="absolute top-1/2 -right-3 transform -translate-y-1/2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70 z-10"
                >
                    <ChevronRightIcon className="h-4 w-4" />
                </button>

                {/* Scrollable container */}
                <div
                    ref={scrollRef}
                    className="flex space-x-6 overflow-x-hidden scroll-smooth py-4"
                >
                    {cardsData.map((card, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-80 relative rounded-xl overflow-hidden"
                        >
                            <img
                                src={card.img}
                                alt={card.title}
                                className="w-full h-64 object-cover"
                            />
                            {/* <div className="absolute top-[60%] left-4 right-4 text-white">
    <h3 className="font-semibold text-lg">{card.title}</h3>
    <p className="text-sm mt-1">{card.desc}</p>
  </div> */}
                            <div className="absolute top-[60%] left-4 right-4 text-white">
                                <h3 className="font-semibold text-lg">{card.title}</h3>
                                <p className="text-sm mt-1">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
