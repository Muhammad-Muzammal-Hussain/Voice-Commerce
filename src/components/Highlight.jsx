import React from 'react'

export default function Highlight({highlight:{heading,
    title,
    text,
    forward,
    btn,
    url,
    img}}) {
  return (
    <>
    <div className='flex md:flex-wrap-reverse text-center p-4'>
   
      <div className='px-20 md:px-32 py-8'>
        <img src={img} alt="img" className='transitions-theme hover:rotate-[25deg] rotate-0 cursor-pointer object-fill' />
      </div>
      <div>
        <h1 className='text-blue-400 text-5xl  md:text-4xl font-bold'>{heading}</h1>
        <h1 className='font-bold text-4xl md:text-3xl'>{title}</h1>
        <p className='md:text-sm py-3'>{text}</p>
        <button className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>{btn}</button>
      </div>
    </div>
    </>
  )
}
