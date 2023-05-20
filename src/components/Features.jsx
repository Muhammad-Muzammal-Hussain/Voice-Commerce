import React from 'react'

export default function Features({sneaker:{heading,
    title,
    text,
    btn,
    url,
    img}}) {
  return (
    <>
      <div className='flex md:flex-col p-12'>
      <div className=' md:text-center'>

        <h1 className='text-blue-400 font-bold text-4xl md:text-3xl filter'>{heading}</h1>
        <h1 className='font-bold text-3xl mb-2 filter'>{title}</h1>
        <p className='md:text-sm py-2'>{text}</p>
        <button className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>{btn}</button>
      </div>
        <div className='md:p-10 sm:p-10'>
            <img src={img} alt="img" className='transitions-theme rotate-[20deg] hover:rotate-0 cursor-pointer'/>
        </div>
      </div>
    </>
  )
}
