'use client';
import Link from 'next/link';

export default function LynnNavbar() {
  return (
    <nav className="flex items-center justify-between px-0 py-4 bg-white">
      {/* Logo (left) */}
      <div className="flex items-center h-full">
        <img
          src="/lynn.png"
          alt="Lynn"
          className="w-[80px] h-[80px] object-contain translate-y-2.5" // moves logo slightly down
          style={{ transform: 'rotate(0deg)' }}
        />
      </div>

      {/* Button (right) */}
      <a
        href="https://api.whatsapp.com/send/?phone=918377002520&text=Hi+Lynn&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button className="bg-black text-white px-6 py-3 rounded-[15px] hover:bg-gray-800 transition w-full sm:w-auto">
          Request Assistance
        </button>
      </a>

    </nav>
  );
}
