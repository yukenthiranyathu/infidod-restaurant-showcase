import React from 'react';

const MenuHeader = () => {
  return (
    <header className="relative py-12 sm:py-16 md:py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <img
          alt="Abstract spice texture"
          className="w-full h-full object-cover grayscale"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSuUF3dWynDH65QpunPozGuB3jNSioYppwPcNpH_X-grff1Hfe5SuXLsqdENbs6nTwxb910vVrvsxVKMyyrnrkjowbI0Zdf4JLBbn13Tz8mhL4UjejRFEEz7btZ8OXt5uVKHdwpuR0YPTUpAbvCzM-0svlwHL1fK5bmkoUNx7dOJ0gGYh_JLYZMphF9WbwaUFTj8cQxqgDEJWnj96rAsNH4l5yzjhbjhKN-PEeXcfc8g0ClHu9jWsWQCcgOcHj4e6Zip1Hz4TVrQc"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <span className="text-[#f59e0b] font-['Playfair_Display'] italic text-lg sm:text-xl mb-2 block">
          Taste the Tradition
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-['Playfair_Display'] font-bold mb-4 sm:mb-6 text-gray-900">
          Our Masterpiece Menu
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
          Discover the authentic flavors of royal kitchens. From the aromatic Hyderabadi Biryani to the delicate Lucknowi delights, every dish is a journey.
        </p>
      </div>
    </header>
  );
};

export default MenuHeader;