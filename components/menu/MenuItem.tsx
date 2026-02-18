import React from 'react';
import Link from 'next/link';
import { MenuItem } from '@/lib/types';

interface MenuItemProps {
  item: MenuItem;
  isCompact?: boolean;
}

const MenuItemComponent: React.FC<MenuItemProps> = ({ item, isCompact = false }) => {
  return (
    <Link href={`/product/${item.id}`} className="block group">
      <div className="flex gap-3 sm:gap-4 bg-white p-3 sm:p-4 rounded-xl shadow-sm hover:shadow-md border border-transparent hover:border-[#f59e0b]/20 transition-all duration-300 cursor-pointer">
        <div className="shrink-0 relative overflow-hidden rounded-lg w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        <div className="flex flex-col flex-grow justify-between">
          <div>
            <div className="flex justify-between items-start">
              <h3 className="font-['Playfair_Display'] font-bold text-base sm:text-lg md:text-xl text-gray-800 group-hover:text-[#f59e0b] transition-colors">
                {item.name}
              </h3>
              <div className={`w-3 h-3 sm:w-4 sm:h-4 border rounded-full mt-1 ${
                item.type === 'veg' 
                  ? 'border-green-600 bg-green-600' 
                  : 'border-red-600 bg-red-600'
              }`}></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex justify-between items-end mt-2 sm:mt-3">
            <span className="font-bold text-base sm:text-lg text-[#f59e0b]">
              ${item.price.toFixed(2)}
            </span>
            <button 
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-orange-50 flex items-center justify-center text-[#f59e0b] hover:bg-[#f59e0b] hover:text-white transition-colors"
              onClick={(e) => {
                e.preventDefault(); // Prevent navigation when clicking the button
                // Add to cart logic here
                console.log('Add to cart:', item.id);
              }}
            >
              <span className="material-icons text-sm">add</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MenuItemComponent;