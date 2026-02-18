import React from 'react';
import Link from 'next/link';
import { MenuItem } from '@/lib/types';
import MenuItemComponent from './MenuItem';

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  id: string;
  isBiryaniSection?: boolean;
  isCompact?: boolean;
  featuredItem?: MenuItem;
}

const MenuSection: React.FC<MenuSectionProps> = ({
  title,
  items,
  id,
  isBiryaniSection = false,
  isCompact = false,
  featuredItem,
}) => {
  if (items.length === 0) return null;

  return (
    <section id={id}>
      <div className="flex items-center gap-4 mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-bold text-gray-800">
          {title}
        </h2>
        <div className="h-px bg-[#f59e0b] flex-grow opacity-30"></div>
      </div>

      {isBiryaniSection && featuredItem && (
        <Link href={`/product/${featuredItem.id}`} className="block group">
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-orange-200 flex flex-col md:flex-row items-center gap-6 sm:gap-8 relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
            <div className="absolute -right-20 -top-20 w-48 sm:w-64 h-48 sm:h-64 bg-[#f59e0b]/10 rounded-full blur-3xl"></div>
            
            <div className="w-full md:w-1/3 relative z-10">
              <img
                src={featuredItem.image}
                alt={featuredItem.name}
                className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-xl shadow-lg rotate-2 group-hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-[#f59e0b] text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full uppercase tracking-wider">
                Bestseller
              </div>
            </div>

            <div className="w-full md:w-2/3 space-y-3 sm:space-y-4 z-10">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-gray-900 group-hover:text-[#f59e0b] transition-colors">
                  {featuredItem.name}
                </h3>
                <div className="w-4 h-4 border border-red-600 rounded-full bg-red-600"></div>
              </div>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
                {featuredItem.description}
              </p>
              <div className="flex items-center gap-4 pt-2 sm:pt-4">
                <span className="text-2xl sm:text-3xl font-bold text-[#f59e0b]">
                  ${featuredItem.price.toFixed(2)}
                </span>
                <button 
                  className="bg-[#f59e0b] hover:bg-[#d97706] text-white px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-lg font-semibold shadow-md transition-all flex items-center gap-2 text-sm sm:text-base"
                  onClick={(e) => {
                    e.preventDefault(); // Prevent navigation when clicking the button
                    // Add to cart logic here
                    console.log('Add to cart:', featuredItem.id);
                  }}
                >
                  Add to Cart
                  <span className="material-icons text-sm">shopping_cart</span>
                </button>
              </div>
            </div>
          </div>
        </Link>
      )}

      <div className={`grid grid-cols-1 ${isCompact ? 'lg:grid-cols-2' : 'md:grid-cols-2'} gap-4 sm:gap-6 lg:gap-8`}>
        {items.map((item) => (
          <MenuItemComponent key={item.id} item={item} isCompact={isCompact} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;