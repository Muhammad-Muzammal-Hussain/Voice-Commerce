import React from 'react'

const HeroSkeleton = () => {
  return (
    <div className="relative h-auto w-auto flex flex-col animate-pulse">
      {/* Background Gradient Skeleton */}
      <div className="bg-gray-300 clip-path h-[85vh] lg:h-[75vh] md:h-[65vh] sm:h-[55vh] w-auto absolute top-0 left-0 right-0 opacity-100 z-10"></div>
      
      {/* Main Content Skeleton */}
      <div className="relative opacity-100 z-20 grid items-center justify-items-center nike-container">
        <div className="grid items-center justify-items-center mt-28 md:mt-24">
          {/* Text Skeletons */}
          <div className="h-16 w-96 bg-gray-400 rounded-lg mb-4"></div>
          <div className="h-16 w-80 bg-gray-400 rounded-lg mb-4"></div>
          
          {/* Button Skeleton */}
          <div className="h-12 w-40 bg-gray-400 rounded-xl my-5"></div>
          
          {/* Video Clips Sidebar Skeletons */}
          <div className='grid items-center gap-5 absolute top-[33vh] left-[11%] w-auto h-auto'>
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-16 h-16 bg-gray-400 rounded-full"></div>
            ))}
          </div>
          
          {/* Social Links Sidebar Skeletons */}
          <div className='grid items-center absolute top-[33vh] right-0 gap-3'>
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 bg-gray-400 rounded-full"></div>
            ))}
          </div>
        </div>
        
        {/* Hero Image Skeleton */}
        <div className='flex items-center'>
          <div className="w-[45vh] h-[45vh] bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}

export default HeroSkeleton