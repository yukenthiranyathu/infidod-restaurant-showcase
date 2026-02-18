'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { menuItems } from '@/lib/data';
import MenuHeader from '@/components/menu/MenuHeader';
import CategoryFilter from '@/components/menu/CategoryFilter';
import MenuSection from '@/components/menu/MenuSection';

const MenuPage = () => {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showNonVegOnly, setShowNonVegOnly] = useState(false);

  // Set category from URL param on mount
  useEffect(() => {
    if (categoryParam && ['starters', 'biryani', 'sides', 'desserts'].includes(categoryParam)) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'starters', name: 'Starters' },
    { id: 'biryani', name: 'Biryani Specials' },
    { id: 'sides', name: 'Sides & Curries' },
    { id: 'desserts', name: 'Desserts' },
  ];

  const filteredItems = menuItems.filter((item) => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false;
    if (showVegOnly && item.type !== 'veg') return false;
    if (showNonVegOnly && item.type !== 'non-veg') return false;
    return true;
  });

  const starters = filteredItems.filter(item => item.category === 'starters');
  const biryanis = filteredItems.filter(item => item.category === 'biryani');
  const sides = filteredItems.filter(item => item.category === 'sides');
  const desserts = filteredItems.filter(item => item.category === 'desserts');

  return (
    <div className="min-h-screen bg-[#fffbf2]">
      <MenuHeader />
      
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        showVegOnly={showVegOnly}
        showNonVegOnly={showNonVegOnly}
        onVegChange={setShowVegOnly}
        onNonVegChange={setShowNonVegOnly}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        {(activeCategory === 'all' || activeCategory === 'starters') && starters.length > 0 && (
          <MenuSection
            title="Royal Starters"
            items={starters}
            id="starters"
          />
        )}

        {(activeCategory === 'all' || activeCategory === 'biryani') && biryanis.length > 0 && (
          <MenuSection
            title="Signature Biryanis"
            items={biryanis}
            id="biryani"
            isBiryaniSection
            featuredItem={biryanis.find(item => item.isBestseller)}
          />
        )}

        {(activeCategory === 'all' || activeCategory === 'sides') && sides.length > 0 && (
          <MenuSection
            title="Sides & Curries"
            items={sides}
            id="sides"
            isCompact
          />
        )}

        {(activeCategory === 'all' || activeCategory === 'desserts') && desserts.length > 0 && (
          <MenuSection
            title="Sweet Endings"
            items={desserts}
            id="desserts"
            isCompact
          />
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No items found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default MenuPage;