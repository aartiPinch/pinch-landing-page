'use client';
import Link from 'next/link';

export default function LynnNavbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white">
      {/* Logo (left) */}
      <div className="flex items-center">
        <img
          src="/lynn.png"
          alt="Lynn"
          className="w-[80px] h-[80px] opacity-100"
          style={{ transform: 'rotate(0deg)' }}
        />
      </div>

      {/* Button (right) */}
      <button className="bg-black text-white px-6 py-3 rounded-[15px] hover:bg-gray-800 transition">
        Request Assistance
      </button>
    </nav>
  );
}
