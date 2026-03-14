import React, { memo, useState } from 'react'
import { StarIcon, ShoppingBagIcon } from "@heroicons/react/24/solid"
import { useDispatch } from 'react-redux'
import { setAddItemtoCart, setOpenmyCart } from '../app/CartSlice'
import toast from 'react-hot-toast'

const Items = memo(({ 
  id, 
  title,
  ifExist,
  text,
  rating,
  btn,
  img,
  price,
  color,
  shadow
}) => {
  const dispatch = useDispatch()
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const addToCart = () => {
    const item = { id, title, text, img, color, shadow, price }
    dispatch(setAddItemtoCart(item))
    toast.success(`${title} added to cart!`, {
      icon: '🛒',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      }
    })
  }

  const handleBuyNow = () => {
    addToCart()
    dispatch(setOpenmyCart({ cartState: true }))
  }

  return (
    <article 
      className={`rounded-xl ${color} ${shadow} bg-gradient-to-b grid ${
        ifExist ? 'grid-rows-2 text-center justify-center' : 'flex-wrap'
      } relative p-4 hover:scale-105 w-full cursor-pointer transition-all duration-700 ease-in-out`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="article"
      aria-label={`Product: ${title}`}
    >
      {/* Content Section */}
      <div className='relative z-10'>
        <h3 className='text-slate-200 text-xl md:text-lg font-medium filter line-clamp-1'>
          {title}
        </h3>
        <p className='text-slate-200 md:text-sm line-clamp-2'>{text}</p>
        
        <div className={`flex gap-4 ${ifExist ? 'justify-center' : 'items-center'} my-2`}>
          <span className='bg-sky-50 rounded-sm item-btn1 px-2 py-1 font-semibold'>
            ${price}
          </span>
          <div className='flex items-center'>
            <StarIcon className="icon-style w-5 h-5 md:w-4 md:h-4 text-yellow-400" />
            <span className='text-white md:text-sm ml-1'>{rating}</span>
          </div>
        </div>
        
        <div className={`flex gap-4 ${ifExist ? 'justify-center' : 'items-center'}`}>
          <button
            onClick={addToCart}
            type="button"
            className="bg-white/90 blur-effect-theme button-theme p-0.5 shadow shadow-sky-200 hover:scale-110 transition-transform"
            aria-label={`Add ${title} to cart`}
          >
            <ShoppingBagIcon className="icon-style text-slate-900" />
          </button>
          <button
            onClick={handleBuyNow}
            className='bg-slate-100 item-btn2 text-sm rounded-sm p-1 px-3 hover:bg-white transition-colors'
            aria-label={`Buy ${title} now`}
          >
            {btn}
          </button>
        </div>
      </div>

      {/* Image Section */}
      <div className={`item-img-p ${!ifExist ? 'absolute' : ''} top-5 right-0 items-center flex`}>
        {!imageLoaded && (
          <div className="w-60 h-60 bg-gray-300 animate-pulse rounded-lg"></div>
        )}
        <img
          src={img}
          alt={title}
          className={`w-60 md:w-52 transitions-theme ${
            isHovered ? 'rotate-[25deg]' : '-rotate-[25deg]'
          } cursor-pointer object-fill transition-all duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />
      </div>
    </article>
  )
})

Items.displayName = 'Items'
export default Items