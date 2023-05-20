import React from 'react'
import { StarIcon, ShoppingBagIcon } from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from 'react-redux';
import {setAddItemtoCart,setCartItems, setOpenmyCart} from '../app/CartSlice'
export default function Items({id,title,
  ifExist,
  text,
  rating,
  btn,
  img,
  price,
  color,
  shadow}) {
    const dispatch=useDispatch()
    // console.log(items)
    const addToCart = () => {
      const item={ id, title, text, img, color, shadow, price }
    dispatch(setAddItemtoCart(item))
    }
    
    const onCartToggle = () => {
      dispatch(
        setOpenmyCart({
          cartState:true
        })
      )
    }
    return (
      <>
     <div className={`rounded-xl  ${color} ${shadow} bg-gradient-to-b grid  ${ifExist ? 'grid-rows-2 text-center justify-center': 'flex-wrap' }  relative  p-4  hover:scale-105  w-full cursor-pointer transition-theme transition-all duration-700` }>
    <div className='relative z-10'>
      <h1 className='text-slate-200 text-xl md:text-lg font-medium filter '>{title}</h1>
      <p className='text-slate-200 md:text-sm'>{text}</p>
      <div className={`flex gap-4 ${ifExist? ' justify-center':'items-center'} `}>
        <button className='bg-sky-50 rounded-sm item-btn1'>
          ${price}
        </button>
        <div className='flex items-center'>

        <StarIcon className="icon-style w-5 h-5 md:w-4 md:h-4" />
        <p className='text-white md:text-sm'>{rating}</p>
        </div>
      </div>
      <div className={`flex gap-4 ${ifExist? ' justify-center':'items-center'} `}>

      <button   onClick={()=> addToCart()}
              type="button"
              className="bg-white/90 blur-effect-theme button-theme p-0.5 shadow shadow-sky-200"
             
            >
              <ShoppingBagIcon className="icon-style text-slate-900" />
            </button>
        <button  onClick={()=> {addToCart();onCartToggle();}}className='bg-slate-100 item-btn2 text-sm rounded-sm p-1'>{btn}</button>
      </div>
     </div>
     <div className={`item-img-p ${!ifExist?'absolute':''} top-5 right-0 items-center flex`}>

      <img src={img} alt="" className='w-60 md:w-52 transitions-theme hover:-rotate-[25deg] rotate-0 cursor-pointer object-fill'/>
     </div>

      </div>
    </>
  )
}
