import React, { useState, useMemo } from 'react'
import Items from './Items'
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"

export default function Sales({ ifExist, endpoint: { title, items } }) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = ifExist ? 8 : 6

  // Pagination logic
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return items.slice(startIndex, startIndex + itemsPerPage)
  }, [items, currentPage, itemsPerPage])

  const totalPages = Math.ceil(items.length / itemsPerPage)

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className='p-1 py-10 relative' aria-label={`${title} section`}>
      <div className='flex justify-between items-center px-7 mb-6'>
        <h2 className='text-3xl font-bold'>{title}</h2>
        
        {/* Pagination Controls */}
        {items.length > itemsPerPage && (
          <div className='flex gap-2'>
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`p-2 rounded-full transition-all ${
                currentPage === 1 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-theme text-white hover:scale-110'
              }`}
              aria-label="Previous page"
            >
              <ChevronLeftIcon className='w-5 h-5' />
            </button>
            <span className='flex items-center px-3'>
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-full transition-all ${
                currentPage === totalPages 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-theme text-white hover:scale-110'
              }`}
              aria-label="Next page"
            >
              <ChevronRightIcon className='w-5 h-5' />
            </button>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className={`grid ${
        ifExist 
          ? 'grid-cols-4 xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1' 
          : 'grid-cols-3 md:grid-cols-2 sm:grid-cols-1'
        } gap-5 items-center justify-center p-6 relative`}
      >
        {paginatedItems.map((item, index) => (
          <div 
            key={item.id || index}
            className="slide-in-elliptic-top-fwd"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Items {...item} ifExist={ifExist} />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {paginatedItems.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-500">No products found in this category.</p>
        </div>
      )}
    </section>
  )
}