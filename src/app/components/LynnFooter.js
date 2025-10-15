'use client';

import React from 'react';
import { FaFacebook, FaLinkedin, FaInstagram, FaMedium } from 'react-icons/fa';

const Footer = ({ scrollToForm }) => {
  return (
    <footer className="w-full bg-white text-sm text-gray-600 text-center">

      {/* Logo */}
      <img
        src="/lynn.png"
        alt="Pinch Concierge"
        className="w-[112px] h-[112px] object-contain mx-auto mb-6 md:mb-8"
      />

      {/* CTA */}
      <div className="w-full px-4 sm:px-6 py-8 md:py-12">
        <h2 className="text-[56px] font-[450] leading-[72px] tracking-[-3%] font-testuale text-gray-900 text-center break-words">
          Let Lynn Handle <br />the Details
        </h2>

        <p className="mt-3 text-gray-600 text-base font-medium leading-[24px] tracking-[0.2px] text-center font-sans max-w-full mx-auto break-words">
          Lynn combines AI intelligence with the trusted human support of Pinch,
          <br className="hidden md:block" />
          a lifestyle management service helping hundreds of households live effortlessly.
        </p>

        <button className="mt-8 sm:mt-10 bg-black text-white px-6 py-3 rounded-[15px] hover:bg-gray-800 transition">
          Talk to Lynn
        </button>
      </div>

      {/* Full-width border above Footer Links */}
      <div className="w-full border-t border-gray-300"></div>

            {/* Footer Links */}
            {/* <div className="max-w-6xl mx-auto grid grid-cols-3 gap-6 mb-10 mt-6 text-center">
                <div className="space-y-2 ">
                    <a href="https://pinch.co.in/about-us/" className="block hover:text-black transition">About</a>
                    <a href="https://pinch.co.in/blog/" className="block hover:text-black transition">Blog</a>
                    <a href="https://pinch.co.in/media-kit/" className="block hover:text-black transition">Media Kit</a>
                </div>
                <div className="space-y-2 ">
                    <a href="https://pinch.co.in/developers/" className="block hover:text-black transition">Developers</a>
                    <a href="https://pinch.co.in/corporates/" className="block hover:text-black transition">Corporates</a>
                    <a href="https://pinch.co.in/landlords/" className="block hover:text-black transition">Landlords</a>
                </div>
                <div className="space-y-2">
                    <a href="https://pinch.co.in/contact/" className="block hover:text-black transition">Contact</a>
                    <a href="https://pinch.co.in/careers/" className="block hover:text-black transition">Careers</a>
                    <a href="#" className="block hover:text-black transition">Support</a>
                </div>
            </div> */}


            {/* Full-width border above Social Icons */}
              {/* Full-width border above Social Icons */}
      <div className="w-full border-t border-gray-300"></div>

      {/* Social Icons */}
      <div className="w-full flex justify-center gap-6 my-8 text-xl text-gray-700">
        <a href="https://www.facebook.com/thepinchlife" className="hover:text-black transition"><FaFacebook /></a>
        <a href="https://in.linkedin.com/company/livewithpinch" className="hover:text-black transition"><FaLinkedin /></a>
        <a href="https://www.instagram.com/pinch.co.in/" className="hover:text-black transition"><FaInstagram /></a>
        <a href="https://medium.com/thepinch-life" className="hover:text-black transition"><FaMedium /></a>
      </div>

      {/* Footer Bottom */}
      <div className="w-full border-t border-gray-300 pt-4 flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 text-xs text-gray-500">
        {/* Left side */}
        <p className="text-center sm:text-left w-full sm:w-auto">
          Lynn by Pinch © 2025 | Calm Intelligence for Effortless Living
        </p>

        {/* Right side */}
        <div className="mt-2 sm:mt-0 flex flex-col sm:flex-row sm:space-x-4 space-y-1 sm:space-y-0 w-full sm:w-auto text-center sm:text-right">
          <a href="#" className="hover:text-black transition">Terms of Service</a>
          <a href="#" className="hover:text-black transition">Bookings & Refunds</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
