import React from 'react';

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="border rounded-lg p-4 animate-pulse">
      <div className="bg-gray-300 h-40 rounded-md mb-4"></div>
      <div className="space-y-2">
        <div className="bg-gray-300 h-4 rounded w-3/4"></div>
        <div className="bg-gray-300 h-6 rounded w-1/2"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
