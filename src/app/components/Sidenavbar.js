// components/SideNavbar.jsx
'use client';
import Link from 'next/link';

export default function SideNavbar() {
  return (
    <nav className="fixed left-0 top-0 h-full w-[20vw] bg-white/100 backdrop-blur-md flex flex-col justify-end items-right p-4 gap-4 border-r border-gray-300">
      {/* Text links */}
      <Link href="#home" className="text-gray-900 hover:text-gray-500">
        Home
      </Link>
      <Link href="#services" className="text-gray-900 hover:text-gray-500">
        Services
      </Link>
      <Link href="#works" className="text-gray-900 hover:text-gray-500">
        How it works
      </Link>
      {/* <Link href="#contact" className="text-gray-900 hover:text-gray-500">
        Personal
      </Link>
      <Link href="#contact" className="text-gray-900 hover:text-gray-500">
        Testimonials
      </Link> */}
    </nav>
  );
}
