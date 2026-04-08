import React from 'react'
import emptybag from '../../assets/emptybag.png'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
export default function CartEmpty({onCartToggle}) {
  return (
    <>
     <div className='justify-center flex-col flex items-center h-screen gap-11 text-center'>
        <img src={emptybag} alt="emptybag"
        className='w-40 lg:w-36 sm:w-28 h-auto' />
        <button  onClick={onCartToggle} 
            
            className='button-theme bg-gradient-to-b from-amber-500 to-orange-500 shadow-lg flex items-center gap-3 py-2 font-semibold active:scale-110'>
            <ArrowLeftIcon
                className='w-5 h-5'
            />
            <span className='md:text-sm font-semibold'>
            Back To Nike Store
            </span>
        </button>
     </div> 
    </>
  )
}
