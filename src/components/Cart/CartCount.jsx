import { ChevronDoubleLeftIcon, XMarkIcon } from '@heroicons/react/24/outline'
import React from 'react'
import { useDispatch } from 'react-redux'
import { setClearItems,  } from '../../app/CartSlice'

export default function CartCount({onCartToggle,totalQuantity}) {
  const dispatch=useDispatch()
  const clearItems = () => {
    dispatch(setClearItems())
  }
  
  return (
    <>
      <div className='bg-white h-10 sticky top-0 right-0 flex justify-between'>
        <div className='flex gap-2 items-center p-2'>
            <div className='cursor-pointer'
             onClick={onCartToggle} 
            >
              <ChevronDoubleLeftIcon
                className='w-5 h-5'
              />  
            </div>
            <div className='flex items-center gap-2'>
                <h1 className='font-medium'>Your Cart  
                  <span className='bg-black  rounded md:text-sm px-1.5 py-1 text-slate-100 font-normal ml-1'>({totalQuantity} items)</span>
                </h1>
            </div>
        </div>
        <div className='flex items-center'>
            <button onClick={clearItems}
            type='button'className='rounded bg-theme-cart active:scale-90 p-0.5 mr-2'>
                <XMarkIcon className='w-5 h-5 text-white stroke-[2]' />
            </button>
        </div>
      </div>
    </>
  )
}
