import React from 'react';

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 w-full animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full h-40 bg-gray-300 rounded-md mb-4"></div>
      {/* Title Skeleton */}
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      {/* Price Skeleton */}
      <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
      {/* Savings Skeleton */}
      <div className="h-4 bg-gray-300 rounded w-1/3"></div>
    </div>
  );
};

export default ProductCardSkeleton;
