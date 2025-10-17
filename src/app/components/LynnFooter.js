'use client';

import React from 'react';
import { FaFacebook, FaLinkedin, FaInstagram, FaMedium } from 'react-icons/fa';

const Footer = ({ scrollToForm }) => {
  return (
    <footer className="w-full bg-white text-sm text-gray-600 text-center pt-[40px] pb-[40px]">
      {/* Logo */}
      <img
        src="/lynn.gif"
        alt="Pinch Concierge"
        className="w-[112px] h-[112px] object-contain mx-auto mt-5 mb-[-20px]"
      />

      {/* CTA */}
      <div className="w-full px-0 py-8 md:py-12">
        <h1 className="h1-custom">
          Let Lynn Handle <br />the Details
        </h1>

        <p className="font-neue-color text-center max-w-full mx-auto break-words">
          Lynn combines AI intelligence with the trusted human support of Pinch,
          <br className="hidden md:block" />
          a lifestyle management service helping hundreds of households live effortlessly.
        </p>
        <div className="flex justify-center sm:justify-center mt-[20px] mb-[30px] px-4 sm:px-0">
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
                <span className="text-white font-bold">Talk to Lynn</span>

              </span>
            </button>
          </a>
        </div>



      </div>

      {/* Footer Bottom */}
      <div className="w-full border-t border-gray-300 pt-4 flex flex-col sm:flex-row items-center justify-between px-0 text-xs text-gray-500">
        {/* Left side */}
        <p className="font-neue-color text-center sm:text-left w-full sm:w-auto">
          Lynn by Pinch © 2025 | Calm Intelligence for Effortless Living
        </p>

        {/* Right side */}
        <div className="font-neue-color mt-2 sm:mt-0 flex flex-col sm:flex-row sm:space-x-4 space-y-1 sm:space-y-0 w-full sm:w-auto text-center sm:text-right">
          <a href="https://pinch.co.in/terms-conditions/" className="font-neue-color hover:text-black transition">Terms of Service</a>
          <a href="https://pinch.co.in/bookings-refunds/" className="font-neue-color hover:text-black transition">Bookings & Refunds</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
