'use client';

import React from 'react';
import { FaFacebook, FaLinkedin, FaInstagram, FaMedium } from 'react-icons/fa';

const Footer = ({ scrollToForm }) => {
    return (
        <footer className="bg-white border-t border-gray-300 py-12 px-6 text-sm text-gray-600 text-center">

            {/* Logo */}
            <img
                src="/logo-pinch.png"
                alt="Pinch Concierge"
                className="w-[120px] h-[50px] object-contain mx-auto mb-6 md:mb-8"
            />

            <div className="max-w-6xl mx-auto">
                {/* CTA */}
                <div className="mb-12 px-4 md:px-0">
                    <h2 className="text-xl md:text-2xl lg:text-3xl begum text-gray-900">
                        Experience the Luxury <br /> of Effortless Living

                    </h2>

                    <p className="font-neue-color mt-3 max-w-md mx-auto text-gray-600 text-sm md:text-base">
                        From daily tasks to life’s biggest moments, let us handle the <br className="hidden md:inline" />   details so you can focus on what truly matters.
                    </p>
                    <button
                        onClick={() => scrollToForm && scrollToForm()}
                        className="font-neue-only mt-5 bg-black text-white px-5 md:px-6 py-2 rounded-full hover:bg-gray-800 transition"
                    >
                        Request Concierge Assistance
                    </button>
                </div>
            </div>

            {/* Full-width border above Footer Links */}
            <div className="border-t border-gray-300 w-full"></div>

            {/* Footer Links */}
            <div className="font-neue-only max-w-6xl mx-auto grid grid-cols-3 gap-6 mb-10 mt-6 text-center">
                <div className="font-neue-color space-y-2 ">
                    <a href="https://pinch.co.in/about-us/" className="block hover:text-black transition">About</a>
                    <a href="https://pinch.co.in/blog/" className="block hover:text-black transition">Blog</a>
                    <a href="https://pinch.co.in/media-kit/" className="block hover:text-black transition">Media Kit</a>
                </div>
                <div className="font-neue-color space-y-2 ">
                    <a href="https://pinch.co.in/developers/" className="block hover:text-black transition">Developers</a>
                    <a href="https://pinch.co.in/corporates/" className="block hover:text-black transition">Corporates</a>
                    <a href="https://pinch.co.in/landlords/" className="block hover:text-black transition">Landlords</a>
                </div>
                <div className="font-neue-color space-y-2">
                    <a href="https://pinch.co.in/contact/" className="block hover:text-black transition">Contact</a>
                    <a href="https://pinch.co.in/careers/" className="block hover:text-black transition">Careers</a>
                    <a href="#" className="block hover:text-black transition">Support</a>
                </div>
            </div>


            {/* Full-width border above Social Icons */}
            <div className="border-t border-gray-300 w-full"></div>

            {/* Social Icons */}
            <div className=" max-w-6xl mx-auto flex justify-center gap-6 my-8 text-xl text-gray-700">
                <a href="https://www.facebook.com/thepinchlife" className="hover:text-black transition"><FaFacebook /></a>
                <a href="https://in.linkedin.com/company/livewithpinch" className="hover:text-black transition"><FaLinkedin /></a>
                <a href="https://www.instagram.com/pinch.co.in/" className="hover:text-black transition"><FaInstagram /></a>
                <a href="https://medium.com/thepinch-life" className="hover:text-black transition"><FaMedium /></a>
            </div>

            {/* Footer Bottom */}
            <div className="font-neue-color border-t border-gray-300 pt-4 text-xs text-gray-500 max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between">
                {/* Left side */}
                <p className="font-neue-color text-center sm:text-left">
                    2025 © Pinch Lifestyle Services Private Limited
                </p>

                {/* Right side */}
                <div className="font-neue-color mt-2 sm:mt-0 flex flex-col sm:flex-row sm:space-x-4 space-y-1 sm:space-y-0 text-center sm:text-right">
                    <a href="https://pinch.co.in/terms-conditions/" className="font-neue-color hover:text-black transition">Terms of Service</a>
                    <a href="https://pinch.co.in/bookings-refunds/" className="font-neue-color hover:text-black transition">Bookings & Refunds</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
