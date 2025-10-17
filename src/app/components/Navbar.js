'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/logo-pinch.png"
          alt="Pinch Logo"
          className="w-[128px] h-[55px] opacity-100"
          style={{ transform: 'rotate(0deg)' }}
        />


      </div>

      {/* Button */}
      <Link
        href="#"
        className="bg-black text-white text-sm px-4 py-2 rounded-full hover:bg-gray-800 transition"
      >
        Get Membership
      </Link>
    </nav>
  );
}
