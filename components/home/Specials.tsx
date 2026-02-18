import React from 'react';
import Link from 'next/link';

const Specials = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6" id="menu">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4gxn9OA9Y5hGLTzwMYeM5rQZC52lYkD_tXCgUL_f47gC5RMr4RM4BPcMPfFetPQjLlu4FAQT3zbZZcv8RFNMD7tXRgCRVYiwCEuIr5xbgTLINTjaCH2PE5nOO6OF7xawwF3WvlPhd8Gdtl2o36yX-75XPn1cfY13dALIUFxeKOglDZUb0r8BfA6KV9S_6l5kwZ3DFayZH1NTI1jUSOIj13oUWGxidYLF8YpusVoEJHGNdTgyMuQ2TSDbHHTo-3YIBr8smnSxa4s')] bg-cover"></div>
          
          <div className="grid lg:grid-cols-2 relative z-10">
            <div className="p-8 sm:p-10 lg:p-16 flex flex-col justify-center">
              <div className="inline-block w-12 h-1 bg-[#f59e0b] mb-4 sm:mb-6"></div>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                InfidDod <span className="text-[#f59e0b]">Specials</span>
              </h2>
              
              <ul className="space-y-4 sm:space-y-6">
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="material-icons-outlined text-[#f59e0b] mt-1">star</span>
                  <div className="flex-1">
                    <h4 className="text-white text-lg sm:text-xl font-bold">Hyderabadi Dum Biryani</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1">Slow-cooked goat meat with saffron rice.</p>
                  </div>
                  <span className="text-[#f59e0b] font-bold ml-auto">$18</span>
                </li>
                
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="material-icons-outlined text-[#f59e0b] mt-1">star</span>
                  <div className="flex-1">
                    <h4 className="text-white text-lg sm:text-xl font-bold">Chicken 65 Biryani</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1">Spicy fried chicken atop aromatic rice.</p>
                  </div>
                  <span className="text-[#f59e0b] font-bold ml-auto">$15</span>
                </li>
                
                <li className="flex items-start gap-3 sm:gap-4">
                  <span className="material-icons-outlined text-[#f59e0b] mt-1">eco</span>
                  <div className="flex-1">
                    <h4 className="text-white text-lg sm:text-xl font-bold">Paneer Tikka Biryani</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1">Grilled cottage cheese with veggie layers.</p>
                  </div>
                  <span className="text-[#f59e0b] font-bold ml-auto">$14</span>
                </li>
              </ul>
              
              <div className="mt-8 sm:mt-10 bg-[#f59e0b]/20 p-4 rounded-xl border border-[#f59e0b]/50 text-center">
                <p className="text-white font-['Playfair_Display'] text-base sm:text-lg">Lunch Special: 12:00 PM - 3:00 PM</p>
                <p className="text-[#f59e0b] font-bold text-xl sm:text-2xl">Get a Free Soft Drink!</p>
              </div>
            </div>
            
            <div className="relative h-80 sm:h-96 lg:h-auto">
              <img
                alt="Biryani Pot"
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA5WjLvvG_157ufkim-oHsFIM3NrYIuHhaRcCVMM7ROl-jvzLMpVesBUjaMmqftLu66Le2OsicStEtg7LJR2hja93DQfuR2G6uyXzTT5YQQGK0yoZDEp8NhVdQ0oMff2bGKMxY3Ewi2GVwpj_ty-EffB4geQ3MbIQQbY1tLDDtS-bygKrWglnxs22AyXq5Pc78e7cPUsfhzhcEAZ2uJ81_zpA0UGKsHd4lgzdzK2FPmf6oRT_F1BWq_pn6rH4BAgTSWEsCiqJJiTs"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent lg:bg-gradient-to-r"></div>
              <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 text-white">
                <p className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#f59e0b]">Chef's Choice</p>
                <p className="font-bold text-base sm:text-xl">Family Platter available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specials;