import React, { useState } from 'react'

export default function Highlight({ highlight: { heading, title, text, forward, btn, url, img } }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className='flex md:flex-wrap-reverse text-center p-12 bg-gradient-to-l from-gray-50 to-white' aria-label="Highlight section">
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
      
      <div className='flex-1 flex flex-col justify-center'>
        <h2 className='text-blue-400 text-5xl md:text-4xl font-bold mb-2'>{heading}</h2>
        <h3 className='font-bold text-4xl md:text-3xl mb-4'>{title}</h3>
        <p className='md:text-sm py-3 text-gray-600 max-w-lg mx-auto'>{text}</p>
        <button 
          className='bg-black text-white p-2 px-6 rounded-lg shadow-lg blur-effect-theme my-2 hover:bg-gray-800 transition-colors transform hover:scale-105 active:scale-95 mx-auto'
          onClick={() => window.open(url, '_blank')}
          aria-label={btn}
        >
          {btn}
        </button>
      </div>
    </section>
  )
}