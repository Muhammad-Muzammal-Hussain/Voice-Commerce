import React from 'react'

const CartSkeleton = () => {
  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 bg-white/50 backdrop-blur-sm h-screen z-[250] w-full">
      <div className="absolute right-0 h-screen max-w-xl w-full bg-white shadow-xl">
        {/* Cart Header Skeleton */}
        <div className='bg-gray-100 h-10 sticky top-0 right-0 flex justify-between p-2 animate-pulse'>
          <div className='flex gap-2 items-center'>
            <div className='w-5 h-5 bg-gray-300 rounded'></div>
            <div className='h-5 w-32 bg-gray-300 rounded'></div>
          </div>
          <div className='w-5 h-5 bg-gray-300 rounded'></div>
        </div>

        {/* Cart Items Skeletons */}
        <div className='h-[80vh] overflow-y-scroll py-3'>
          {[1, 2, 3].map((i) => (
            <div key={i} className='flex justify-between p-3 animate-pulse'>
              <div className='flex gap-5'>
                <div className='bg-gray-300 rounded p-3 w-36 h-36'></div>
                <div>
                  <div className='h-5 w-32 bg-gray-300 rounded mb-2'></div>
                  <div className='h-4 w-24 bg-gray-300 rounded mb-4'></div>
                  <div className='flex gap-2'>
                    <div className='w-6 h-6 bg-gray-300 rounded'></div>
                    <div className='w-6 h-6 bg-gray-300 rounded'></div>
                    <div className='w-6 h-6 bg-gray-300 rounded'></div>
                  </div>
                </div>
              </div>
              <div className='flex flex-col gap-4 items-center'>
                <div className='h-5 w-16 bg-gray-300 rounded'></div>
                <div className='w-6 h-6 bg-gray-300 rounded'></div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Footer Skeleton */}
        <div className='fixed bottom-0 w-full px-5 py-2 bg-gray-100 left-0 right-0 z-[100] animate-pulse'>
          <div className='flex justify-between mb-2'>
            <div className='h-5 w-24 bg-gray-300 rounded'></div>
            <div className='h-5 w-16 bg-gray-300 rounded'></div>
          </div>
          <div className='h-4 w-48 bg-gray-300 rounded mx-auto mb-2'></div>
          <div className='h-10 w-full bg-gray-300 rounded'></div>
        </div>
      </div>
    </div>
  )
}

export default CartSkeleton