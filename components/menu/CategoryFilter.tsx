import React from 'react';

interface CategoryFilterProps {
  categories: { id: string; name: string }[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  showVegOnly: boolean;
  showNonVegOnly: boolean;
  onVegChange: (value: boolean) => void;
  onNonVegChange: (value: boolean) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
  showVegOnly,
  showNonVegOnly,
  onVegChange,
  onNonVegChange,
}) => {
  const handleVegChange = () => {
    if (showVegOnly) {
      onVegChange(false);
    } else {
      onVegChange(true);
      onNonVegChange(false);
    }
  };

  const handleNonVegChange = () => {
    if (showNonVegOnly) {
      onNonVegChange(false);
    } else {
      onNonVegChange(true);
      onVegChange(false);
    }
  };

  return (
    <div className="sticky top-[72px] z-40 bg-[#fffbf2] py-4 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex overflow-x-auto gap-2 md:gap-4 w-full md:w-auto pb-2 md:pb-0 category-scroll">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold transition-all text-sm sm:text-base ${
                  activeCategory === category.id
                    ? 'bg-[#f59e0b] text-white shadow-md'
                    : 'bg-white border border-gray-200 hover:border-[#f59e0b] hover:text-[#f59e0b]'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 bg-orange-50 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
            <label className="flex items-center cursor-pointer gap-2">
              <input
                type="checkbox"
                checked={showVegOnly}
                onChange={handleVegChange}
                className="hidden"
              />
              <div className={`w-4 h-4 border-2 border-green-600 flex items-center justify-center rounded-sm ${
                showVegOnly ? 'bg-green-600' : ''
              }`}>
                {showVegOnly && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-700">Veg Only</span>
            </label>

            <div className="h-4 w-px bg-gray-300"></div>

            <label className="flex items-center cursor-pointer gap-2">
              <input
                type="checkbox"
                checked={showNonVegOnly}
                onChange={handleNonVegChange}
                className="hidden"
              />
              <div className={`w-4 h-4 border-2 border-red-600 flex items-center justify-center rounded-sm ${
                showNonVegOnly ? 'bg-red-600' : ''
              }`}>
                {showNonVegOnly && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-700">Non-Veg Only</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;