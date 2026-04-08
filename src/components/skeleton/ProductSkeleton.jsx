import React from 'react'

const ProductSkeleton = ({ count = 4, grid = true }) => {
  const skeletons = Array(count).fill(null)

  return (
    <div className={`${grid ? 'grid grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5' : 'flex flex-col'} p-6`}>
      {skeletons.map((_, index) => (
        <div 
          key={index} 
          className="rounded-xl bg-gradient-to-b from-gray-200 to-gray-300 p-4 animate-pulse"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Image Skeleton */}
          <div className="relative z-10">
            <div className="h-6 bg-gray-400 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-400 rounded w-1/2 mb-4"></div>
            
            {/* Price and Rating Row */}
            <div className="flex gap-4 items-center mb-4">
              <div className="h-8 bg-gray-400 rounded w-16"></div>
              <div className="flex items-center gap-1">
                <div className="w-5 h-5 bg-gray-400 rounded-full"></div>
                <div className="h-4 bg-gray-400 rounded w-8"></div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="flex gap-4 items-center">
              <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
              <div className="h-8 bg-gray-400 rounded w-20"></div>
            </div>
          </div>

          {/* Product Image Placeholder */}
          <div className="mt-4 flex justify-center">
            <div className="w-40 h-40 bg-gray-400 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductSkeleton