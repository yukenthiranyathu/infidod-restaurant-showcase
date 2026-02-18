import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 relative" id="about">
      <img
        alt="Spices"
        className="absolute top-10 right-0 w-20 sm:w-32 object-contain opacity-20 rotate-45 pointer-events-none hidden lg:block"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB3o1udErTHETHZvBjuXK6mK3UCq0RGUzNvHhepGOWta2phxSmKxeMbx1k5gY5HX6y8-Zl9TyXZbRNT-ujWKyVEHWNoDaNhxOiyQZeFwi7Cpy4R3z2INmiQaINRgu1AhBrRRhDGaLJmiMwgxRS443PrWGZVkq44gGNu0MfwZ3FNcy3FbvjHYlf38XRn298iOH7h24anucO-sS5NG9MnxuWQHx23Q8LZJXJZ0gdsMGH3KYUvDik_TMZRxwwbFARQffWpl8Nv7y4HoQ"
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className="relative order-2 md:order-1">
          <div className="absolute -inset-4 bg-[#f59e0b]/20 rounded-full blur-xl"></div>
          <img
            alt="Biryani bowl top view"
            className="relative z-10 w-full max-w-md mx-auto rounded-full shadow-2xl border-4 border-white"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkQKI0uV4Vc1DQMG5vmfEmog2L7LE7pG7bPdrr0xOUGFKuEFHXUOF3oPneZkzu4lNTUE_92LRi5JhZ884sK2ptmI8sjnXjOATH1cuZ_pxsqbCGyRQl-uXIFT8UeQBnM_hDWcJG3vFV_2INAFMqBLKL-Cld7tptGyHsVw_0bY9ek4l0PKXXI7EO7fnns8kXAMUZNVkEXQkzsvAES9wceemzuaIAmpV4oFo5TldSUz1Nyl7U8AFdqGfnT1rtDrySZylKZoqM9LBT1Hw"
          />
          <div className="absolute -bottom-6 -right-6 z-20">
            <div className="bg-white p-2 rounded-full shadow-lg">
              <img
                alt="Chef Hat Icon"
                className="w-12 sm:w-16 h-12 sm:h-16 opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvD0vauAR-UHr9q3_u0fCHvkj2pOeRWT9i5J2nkKOKwUr7Z1gVMDK0aofcD32t4r1KR5h-DgxK1PMXNWVKcn2-tFdExypIMj_ms6Foa3uO8KmK2T_PRXXj2_6nMJHn8kMVMGetdY0jHsO8OxWndB0iwikGtd91qaNLiMBSyTvfo5MdqMOs2qJlsSodhZNXRlG6uUHMabl4h43pUgRghGuixsMk94pqtI4emhLvm7P5y1ScdMxMfcHt9UO7U5abUHDtdvK1AQ1ACkw"
              />
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 space-y-4 sm:space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#f59e0b]">Discover Us</h3>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-gray-900">Tradition in Every Grain</h2>
          </div>
          
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            InfidDod started as a small family kitchen passionate about preserving the authentic Dum cooking method. Today, we are proud to serve the most aromatic Biryani in the city. Unlike fast-food versions, our Biryani is slow-cooked in sealed pots (Dum Pukht) to trap the flavors.
          </p>
          
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            From the fragrant Saffron of Kashmir to the robust spices of Hyderabad, we source our ingredients meticulously to ensure that every bite transports you to a royal feast.
          </p>
          
          <button className="group flex items-center gap-2 text-[#f59e0b] font-bold hover:text-[#d97706] transition-colors mx-auto md:mx-0">
            Read Our Story
            <span className="material-icons-outlined transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;