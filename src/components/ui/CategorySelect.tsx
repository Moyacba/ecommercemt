import React from 'react';
import { ChevronDownIcon } from './icons';

interface CategorySelectProps {
  categories: string[];
  onSelectCategory?: (category: string) => void;
}

const CategorySelect: React.FC<CategorySelectProps> = ({ categories, onSelectCategory }) => {
  return (
    <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
      {categories.map((category, index) => (
        <button
          key={category}
          onClick={() => onSelectCategory && onSelectCategory(category)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
            index === 0
              ? 'bg-core-primary text-white'
              : 'bg-core-backgroundButton text-core-textSecondary hover:bg-gray-200'
          }`}
        >
          <span>{category}</span>
          <ChevronDownIcon className={`h-4 w-4 ${
            index === 0
              ? ''
              : 'text-core-primary'
          }`} />
        </button>
      ))}
    </div>
  );
};

export default CategorySelect;
