import React from 'react';
import ProductCardSkeleton from '../../components/skeletons/ProductCardSkeleton';

const SearchResultsPageSkeleton: React.FC = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6 animate-pulse">
        <div className="bg-gray-300 h-8 rounded w-1/3"></div>
        <div className="bg-gray-300 h-10 rounded w-48"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
        {Array.from({ length: 10 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

export default SearchResultsPageSkeleton;
