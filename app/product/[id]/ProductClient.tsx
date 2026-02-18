"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { menuItems } from "@/lib/data";
import { notFound } from "next/navigation";
import { MenuItem } from "@/lib/types";

interface ProductClientProps {
  product: MenuItem;
  relatedItems: MenuItem[];
}

const ProductClient = ({ product, relatedItems }: ProductClientProps) => {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedSpice, setSelectedSpice] = useState("mild");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const handleAddonChange = (addon: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon],
    );
  };

  return (
    <div className="min-h-screen bg-[#fffbf2] pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Back button for mobile */}
      <button
        onClick={() => router.back()}
        className="lg:hidden flex items-center text-gray-600 hover:text-[#f59e0b] mb-4 transition-colors"
      >
        <span className="material-icons mr-1">arrow_back</span>
        <span className="text-sm">Back</span>
      </button>

      {/* Breadcrumb */}
      <nav className="flex mb-6 sm:mb-8 text-xs sm:text-sm text-gray-500">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-[#f59e0b] transition">
              Home
            </Link>
          </li>
          <li>
            <span className="material-icons text-xs">chevron_right</span>
          </li>
          <li>
            <Link href="/menu" className="hover:text-[#f59e0b] transition">
              Menu
            </Link>
          </li>
          <li>
            <span className="material-icons text-xs">chevron_right</span>
          </li>
          <li>
            <Link
              href={`/menu?category=${product.category}`}
              className="hover:text-[#f59e0b] transition capitalize"
            >
              {product.category}
            </Link>
          </li>
          <li>
            <span className="material-icons text-xs">chevron_right</span>
          </li>
          <li className="font-medium text-gray-900 line-clamp-1">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4 sm:space-y-6">
          <div className="relative group rounded-2xl overflow-hidden shadow-xl aspect-square bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transform transition duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-white/90 backdrop-blur px-2 sm:px-3 py-1 rounded-full flex items-center shadow-lg">
              <span className="material-icons text-yellow-500 text-xs sm:text-sm mr-1">
                star
              </span>
              <span className="font-bold text-xs sm:text-sm">4.8</span>
              <span className="text-[0.6rem] sm:text-xs text-gray-500 ml-1">
                (245 reviews)
              </span>
            </div>
            {product.isBestseller && (
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#f59e0b] text-white text-xs font-bold px-2 sm:px-3 py-1 rounded-full">
                Bestseller
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            <button className="rounded-xl overflow-hidden aspect-square border-2 border-[#f59e0b] ring-2 ring-[#f59e0b]/20">
              <img
                src={product.image}
                alt="Thumb 1"
                className="w-full h-full object-cover"
              />
            </button>
            <button className="rounded-xl overflow-hidden aspect-square border border-transparent hover:border-[#f59e0b] opacity-70 hover:opacity-100 transition">
              <img
                src={product.image}
                alt="Thumb 2"
                className="w-full h-full object-cover"
              />
            </button>
            <button className="rounded-xl overflow-hidden aspect-square border border-transparent hover:border-[#f59e0b] opacity-70 hover:opacity-100 transition">
              <img
                src={product.image}
                alt="Thumb 3"
                className="w-full h-full object-cover"
              />
            </button>
            <button className="rounded-xl overflow-hidden aspect-square border border-transparent hover:border-[#f59e0b] opacity-70 hover:opacity-100 transition bg-gray-100 flex items-center justify-center">
              <span className="material-icons text-gray-400 text-2xl sm:text-3xl">
                play_circle
              </span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-3 sm:mb-4 flex items-center space-x-2 flex-wrap gap-2">
            {product.isBestseller && (
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide rounded-md">
                Bestseller
              </span>
            )}
            {product.isSpicy && (
              <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wide rounded-md">
                Spicy
              </span>
            )}
            <span
              className={`px-2 py-1 text-xs font-bold uppercase tracking-wide rounded-md ${
                product.type === "veg"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {product.type === "veg" ? "Vegetarian" : "Non-Vegetarian"}
            </span>
          </div>

          <h1 className="font-['Playfair_Display'] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-end space-x-3 sm:space-x-4 mb-4 sm:mb-6">
            <span className="text-2xl sm:text-3xl font-bold text-[#f59e0b]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm sm:text-base text-gray-400 line-through mb-1">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8 border-t border-b border-gray-100 py-4 sm:py-6">
            {/* Spice Level */}
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2 sm:mb-3">
                Spice Level
              </h3>
              <div className="flex space-x-2 sm:space-x-3 flex-wrap gap-2">
                {["mild", "medium", "hot"].map((spice) => (
                  <label key={spice} className="cursor-pointer">
                    <input
                      type="radio"
                      name="spice"
                      value={spice}
                      checked={selectedSpice === spice}
                      onChange={(e) => setSelectedSpice(e.target.value)}
                      className="peer sr-only"
                    />
                    <div
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border text-xs sm:text-sm font-medium transition capitalize ${
                        selectedSpice === spice
                          ? "bg-[#f59e0b] text-white border-[#f59e0b]"
                          : "border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {spice}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2 sm:mb-3">
                Add-ons
              </h3>
              <div className="space-y-2">
                {["Extra Raita", "Boiled Egg", "Double Chicken"].map(
                  (addon, index) => (
                    <label
                      key={addon}
                      className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(addon)}
                        onChange={() => handleAddonChange(addon)}
                        className="form-checkbox h-4 w-4 sm:h-5 sm:w-5 text-[#f59e0b] rounded border-gray-300 focus:ring-[#f59e0b]"
                      />
                      <span className="flex-1 text-gray-600 text-xs sm:text-sm group-hover:text-gray-900 transition">
                        {addon}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-gray-500">
                        +${index === 0 ? "1.50" : index === 1 ? "1.00" : "4.50"}
                      </span>
                    </label>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="flex items-center border border-gray-200 rounded-lg self-start sm:self-auto">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 sm:p-3 text-gray-600 hover:text-[#f59e0b] transition"
              >
                <span className="material-icons text-sm sm:text-base">
                  remove
                </span>
              </button>
              <span className="w-8 sm:w-10 text-center font-bold text-gray-900 text-sm sm:text-base">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 sm:p-3 text-gray-600 hover:text-[#f59e0b] transition"
              >
                <span className="material-icons text-sm sm:text-base">add</span>
              </button>
            </div>

            <button className="flex-1 bg-[#f59e0b] hover:bg-[#d97706] text-white font-bold py-3 sm:py-3.5 px-4 sm:px-6 rounded-lg shadow-lg shadow-[#f59e0b]/30 transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2 text-sm sm:text-base">
              <span className="material-icons-outlined">shopping_cart</span>
              <span>Add to Order</span>
            </button>

            <button className="p-3 sm:p-3.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-red-500 transition self-start sm:self-auto">
              <span className="material-icons-outlined">favorite_border</span>
            </button>
          </div>

          {/* Nutritional Info */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-xl">
            <div className="text-center p-1 sm:p-2">
              <span className="material-icons text-[#f59e0b] text-lg sm:text-xl mb-1">
                local_fire_department
              </span>
              <p className="text-[0.6rem] sm:text-xs text-gray-500 uppercase tracking-wide">
                Calories
              </p>
              <p className="font-bold text-gray-900 text-xs sm:text-sm">
                {product.calories || "650"} Kcal
              </p>
            </div>
            <div className="text-center p-1 sm:p-2 border-l border-r border-gray-200">
              <span className="material-icons text-[#f59e0b] text-lg sm:text-xl mb-1">
                timer
              </span>
              <p className="text-[0.6rem] sm:text-xs text-gray-500 uppercase tracking-wide">
                Prep Time
              </p>
              <p className="font-bold text-gray-900 text-xs sm:text-sm">
                {product.prepTime || "25 mins"}
              </p>
            </div>
            <div className="text-center p-1 sm:p-2">
              <span className="material-icons text-[#f59e0b] text-lg sm:text-xl mb-1">
                group
              </span>
              <p className="text-[0.6rem] sm:text-xs text-gray-500 uppercase tracking-wide">
                Serves
              </p>
              <p className="font-bold text-gray-900 text-xs sm:text-sm">
                {product.serves || "1-2 People"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      {relatedItems.length > 0 && (
        <section className="mt-12 sm:mt-16 lg:mt-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-8 gap-4">
            <div>
              <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                You Might Also Like
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm">
                Perfect companions for your main course
              </p>
            </div>
            <Link
              href="/menu"
              className="flex items-center text-[#f59e0b] font-bold hover:text-[#d97706] transition text-sm"
            >
              View Full Menu
              <span className="material-icons ml-1 text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedItems.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.id}`}
                className="block group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 cursor-pointer">
                  <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transform transition duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/70 p-1 sm:p-1.5 rounded-full shadow-md">
                      <span className="material-icons text-gray-400 text-sm hover:text-red-500 transition">
                        favorite
                      </span>
                    </div>
                    {item.isSpicy && (
                      <span className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-red-500 text-white text-[0.6rem] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                        Hot
                      </span>
                    )}
                    {item.type === "veg" && (
                      <span className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-green-600 text-white text-[0.6rem] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                        Veg
                      </span>
                    )}
                  </div>
                  <div className="p-3 sm:p-4 md:p-5">
                    <h3 className="font-['Playfair_Display'] font-bold text-sm sm:text-base md:text-lg text-gray-900 group-hover:text-[#f59e0b] transition-colors mb-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2 sm:mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#f59e0b] text-sm sm:text-base">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        className="bg-gray-100 hover:bg-[#f59e0b] hover:text-white text-gray-800 p-1.5 sm:p-2 rounded-lg transition"
                        onClick={(e) => {
                          e.preventDefault(); // Prevent navigation when clicking the button
                          console.log("Quick add:", item.id);
                        }}
                      >
                        <span className="material-icons text-sm">
                          add_shopping_cart
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductClient;
