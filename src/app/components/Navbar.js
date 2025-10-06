'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/logo-pinch.png"
          alt="Pinch Logo"
          className="h-8 w-20"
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
