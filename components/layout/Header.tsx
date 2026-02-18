'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Locations', href: '/locations' },
    { name: 'Booking', href: '/booking' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 left-0 pt-4 px-4">
      <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-sm rounded-full shadow-lg px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center border border-[#f59e0b]/20">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#f59e0b] rounded-full flex items-center justify-center text-white">
            <span className="material-icons-outlined text-lg sm:text-xl">restaurant_menu</span>
          </div>
          <div>
            <h1 className="font-['Playfair_Display'] text-lg sm:text-2xl text-[#f59e0b] font-bold leading-none">InfidDod</h1>
            <p className="text-[0.5rem] sm:text-[0.6rem] uppercase tracking-widest font-bold text-gray-500">Biryani House</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-['Playfair_Display'] font-medium text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-[#f59e0b] transition-colors ${
                pathname === item.href ? 'text-[#f59e0b]' : 'text-gray-700'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <Link
          href="/booking"
          className="hidden md:block bg-[#f59e0b] hover:bg-[#d97706] text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-transform hover:scale-105 shadow-md"
        >
          Order Now
        </Link>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-icons-outlined text-2xl">menu</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-xl border border-[#f59e0b]/20 p-4">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg hover:bg-[#f59e0b]/10 transition-colors ${
                  pathname === item.href ? 'text-[#f59e0b] font-bold' : 'text-gray-700'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/booking"
              className="bg-[#f59e0b] text-white px-4 py-2 rounded-lg text-center font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;