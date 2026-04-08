import {
  MinusIcon,
  PlusIcon, TrashIcon
} from '@heroicons/react/24/outline'
import React from 'react'
import { useDispatch } from 'react-redux'
import { setDecreaseItem, setIncreaseItem, setRemoveItem } from '../../app/cartSlice'


export default function CartItem({ item: { id, title, text, img, color, shadow, price, cartQuantity } }) {
  const dispatch = useDispatch()
  const removeItem = () => {
    dispatch(setRemoveItem({
      id, title, text, img, color, shadow, price, cartQuantity
    }))

  }
  const onIncreaseItem = () => {
    dispatch(setIncreaseItem(
      {
        id, title, text, img, color, shadow, price, cartQuantity
      }
    ))
  }
  const onDecreaseItem = () => {
    dispatch(setDecreaseItem(
      {
        id, title, text, img, color, shadow, price, cartQuantity
      }
    ))
  }


  return (
    <>
      <div className='flex justify-between p-3'>
        <div className='flex gap-5'>
          <div className={`items-center 
        relative flex ${color} bg-gradient-to-b ${shadow} rounded p-3 `}>

            <img src={img} alt="" className='w-36 object-fill lg:w-28 h-auto' />
            <div className='blur-effect-theme rounded text-sm  absolute top-1 right-1 text-center h-5 -z-1'>${price}</div>
          </div>
          <div>
            <h1 className='font-medium md:text-sm'>{title}</h1>
            <p className='md:text-sm'>{text}</p>
            <div className='flex gap-6 py-3'>
              <button onClick={onDecreaseItem} className='bg-black w-6 h-6 rounded text-white'>
                <MinusIcon />
              </button>
              <div className='text-center bg-black w-6 h-6 rounded text-white'>
                {cartQuantity}
              </div>
              <button onClick={onIncreaseItem} className='bg-black w-6 h-6 rounded text-white'>
                <PlusIcon />
              </button>
            </div>
          </div>
        </div>
        <div className='flex flex-col gap-6 items-center'>
          <h1 className='font-medium'>${price * cartQuantity}</h1>
          <button onClick={removeItem} className='bg-black w-6 h-6 rounded text-white p-0.5'>
            <TrashIcon />
          </button>
        </div>
      </div>
    </>
  )
}
