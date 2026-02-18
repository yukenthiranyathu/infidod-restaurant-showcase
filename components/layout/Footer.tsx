import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#f59e0b] rounded-full flex items-center justify-center text-white">
                <span className="material-icons-outlined">restaurant_menu</span>
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl text-[#f59e0b] font-bold">InfidDod</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Serving authentic, mouth-watering Biryani crafted with passion and traditional spices.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f59e0b] hover:text-white transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f59e0b] hover:text-white transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#f59e0b] hover:text-white transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-[#f59e0b] transition-colors">Home</Link></li>
              <li><Link href="/menu" className="hover:text-[#f59e0b] transition-colors">Our Menu</Link></li>
              <li><Link href="/locations" className="hover:text-[#f59e0b] transition-colors">Locations</Link></li>
              <li><Link href="/booking" className="hover:text-[#f59e0b] transition-colors">Reservations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-xl font-bold mb-6">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <span className="material-icons-outlined text-[#f59e0b] text-lg">phone</span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-icons-outlined text-[#f59e0b] text-lg">email</span>
                <span>hello@infiddod.com</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-icons-outlined text-[#f59e0b] text-lg">location_on</span>
                <span>123 Spice Route, Food District</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-xl font-bold mb-6">Opening Hours</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex justify-between">
                <span>Mon - Fri:</span>
                <span className="text-white">11AM - 11PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sat - Sun:</span>
                <span className="text-white">10AM - 12AM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© 2024 InfidDod Restaurant. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;