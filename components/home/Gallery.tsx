'use client';

import React, { useState } from 'react';
import { galleryImages } from '@/lib/data';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-20 bg-[#fffbf2] relative" id="gallery">
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 sm:mb-12">
          <div>
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#f59e0b] mb-2">Moments</h3>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-gray-900">Our Gallery</h2>
            <p className="text-gray-600 mt-2 max-w-md text-sm sm:text-base">
              Peek inside our restaurant ambience and mouth-watering dishes.
            </p>
          </div>
          
          <div className="flex gap-2 mt-4 md:mt-0">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full border border-gray-300 hover:border-[#f59e0b] hover:text-[#f59e0b] transition-colors text-gray-500"
            >
              <span className="material-icons-outlined">chevron_left</span>
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-full border border-gray-300 hover:border-[#f59e0b] hover:text-[#f59e0b] transition-colors text-gray-500"
            >
              <span className="material-icons-outlined">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer ${
                index === 1 ? 'md:col-span-2' : index === 2 ? 'md:col-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-['Playfair_Display'] text-xl">{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;