import React from 'react';
import Link from 'next/link';

const AppPromo = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div className="text-center md:text-left">
          <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#f59e0b] mb-2">Order Online</h3>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Menu in your Pocket</h2>
          <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
            Craving Biryani but stuck at work? Download the InfidDod app for lightning-fast delivery. 
            Get exclusive app-only discounts, track your order in real-time, and earn loyalty points on every order.
          </p>
          
          <Link
            href="/menu"
            className="inline-flex bg-gray-900 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl items-center gap-3 hover:opacity-90 transition-opacity mb-4"
          >
            <span className="material-icons-outlined text-2xl sm:text-3xl">restaurant</span>
            <div className="text-left">
              <span className="text-xs uppercase block text-gray-400">View Full Menu</span>
              <span className="font-bold text-sm sm:text-base">Order Online</span>
            </div>
          </Link>
          
          <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-6 justify-center md:justify-start">
            <img
              alt="Google Play"
              className="h-10 sm:h-12 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2YVGhDSIjm5UkSWyv2zGDWtPK2Iw9Qb6uU5qyy_k9d0y-gA4pMp4tQiz08kPRHAYUjYqWP5QPvOssHxMWgaTf28p-b0gXToZqkRFewzF9uu7L8cHK1-Nvxm4XH_gHZbDyrdsQaVqGgmYScZWOgBHFx4uN-eJYi9ghz43xknqtLqD99xYNobN9Jfl4k-fhMFWnktjjxsgLQlx2be5s-awHsj3sHTsGsen4wxfFPkxBAzCvQuZJqH41RimqY8Tjg4FyfF30Okcxi1U"
            />
            <img
              alt="App Store"
              className="h-10 sm:h-12 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxpkMf2zLJXqSkxq0YAjUgmucGkauHdwe1NUe-mBsrqwHVpRPu6bmiWBgg253cL0hNKJ2WTE2OcenwA09KbiSrAJ56OMfFHetR4jg3DcwdNIFiC69Du8Xcc5kFjCzUkVGRa4Crw-3P72H0NGJf6IMmA0bUn2PxTFFvimwpGUAJGyWyTFqpNsIJpDoJioZj2jLfU9d1-eoAihiXx2CYU_F-02SQWOWnmNBVuv-owupi45_weeEOANIVX8GYVl1mCqnGne0emIir8Kc"
            />
          </div>
        </div>
        
        <div className="relative flex justify-center mt-8 md:mt-0">
          <div className="absolute inset-0 bg-[#f59e0b]/20 rounded-full blur-3xl transform rotate-12"></div>
          <img
            alt="Mobile App"
            className="relative z-10 rounded-3xl shadow-2xl border-8 border-gray-800 rotate-3 max-w-xs w-full"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk2nNir-9-Fmntf1FDvJbHofAGUHG1oZY0CB9Y_eXZw5wjUrjFBphbjHbQ4kU3lAETfUopKb2aOXDwHw_xdrvUn2gu3PjWwnz-Vu6ubF4tymm3lbWCqceadqHoYf_15W6voWbnaI73FsF5zTgbPPsd-LGZHPSNGJf2EOVQPq5sP9h1DjbK2v58gDdy6ft6s8oeu6OEhRiTcgXh6Ov7NXMctNFpa_oKuRb09dJArFzPbqVgo-RWFknlcha_NksN_9RqniCLkeXI-yE"
          />
        </div>
      </div>
    </section>
  );
};

export default AppPromo;