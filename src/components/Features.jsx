import React, { useState } from 'react'

export default function Features({ sneaker: { heading, title, text, btn, url, img } }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className='flex md:flex-col p-12 bg-gradient-to-r from-gray-50 to-white' aria-label="Features section">
      <div className='md:text-center flex-1'>
        <span className='text-blue-400 font-bold text-4xl md:text-3xl filter inline-block mb-2'>
          {heading}
        </span>
        <h2 className='font-bold text-3xl mb-2 filter'>{title}</h2>
        <p className='md:text-sm py-2 text-gray-600'>{text}</p>
        <button 
          className='bg-black text-white p-2 px-6 rounded-lg shadow-lg blur-effect-theme my-2 hover:bg-gray-800 transition-colors transform hover:scale-105 active:scale-95'
          onClick={() => window.open(url, '_blank')}
          aria-label={btn}
        >
          {btn}
        </button>
      </div>
      
      <div className='px-20 md:px-32 md:py-8 sm:px-10 sm:py-2 flex-1'>
        <img 
          src={img} 
          alt={title}
          className={`transitions-theme ${
            isHovered ? 'rotate-[25deg] scale-110' : 'rotate-0'
          } cursor-pointer object-fill transition-all duration-700`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          loading="lazy"
        />
      </div>
    </section>
  )
}