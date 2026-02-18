import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-[#1f1b18]" id="home">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-900/40 to-transparent"></div>
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#f59e0b]/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        <div className="text-center lg:text-left space-y-4 sm:space-y-6">
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1 rounded-full border border-[#f59e0b] text-[#f59e0b] text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#f59e0b]/10">
            Est. 2024
          </span>
          
          <h1 className=" text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
            The Royal Taste of{' '}
            <span className="text-[#f59e0b]  block text-5xl sm:text-6xl lg:text-8xl mt-2">
              Authentic Biryani
            </span>
          </h1>
          
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            Experience the rich aroma of basmati rice, tender meat, and our secret blend of spices. InfidDod brings the culinary heritage of the Mughal kitchens to your plate.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start pt-4">
            <Link
              href="/booking"
              className="bg-[#f59e0b] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold shadow-lg shadow-[#f59e0b]/30 hover:bg-[#d97706] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <span className="material-icons-outlined text-lg">dining</span>
              Book a Table
            </Link>
            <button className="bg-transparent border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold hover:bg-white hover:text-[#1f1b18] transition-all flex items-center justify-center gap-2 text-sm sm:text-base">
              <span className="material-icons-outlined text-lg">play_circle</span>
              Watch Video
            </button>
          </div>
          
          <div className="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-6 sm:pt-8 text-white">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl sm:text-2xl text-[#f59e0b]">45+</span>
              <span className="text-xs text-gray-400 uppercase leading-tight">Spice<br />Blends</span>
            </div>
            <div className="w-px h-8 sm:h-10 bg-gray-700"></div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl sm:text-2xl text-[#f59e0b]">10k+</span>
              <span className="text-xs text-gray-400 uppercase leading-tight">Happy<br />Customers</span>
            </div>
          </div>
        </div>

        <div className="relative group hidden lg:block">
          <div className="absolute inset-0 bg-[#f59e0b] rounded-full blur-3xl opacity-20 transform scale-90 group-hover:scale-100 transition-transform duration-700"></div>
          <div className="relative z-10 transform transition-transform duration-500 hover:rotate-1">
            <img
              alt="Delicious Hyderabadi Biryani"
              className="w-full h-auto object-cover rounded-full border-8 border-white/10 shadow-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo-RbSZFCZhCS6D5R7B_meL8zIcfxqg0a_CcM5g8fZ0ipPDwj24Mh85G9vvf2G2RcsplQdTDkZrnsz5tDy5h6sU6gCadZyMiQIQI_ejxKQd0smSpNxau1d3Z-ERiR_FA-0XWzHkHcn4oeE5w1bbgFSNbxxWqwVQ479832nlONMIh_Q1MlBgarLLUqzctxsLQy41zV43PwYWj8rtSHxzGjf3hjteKhR3SNMKdYDPCSDz4l2j-Nbw5EmT_WTWDczUFgPrG7MsUZU9YY"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;