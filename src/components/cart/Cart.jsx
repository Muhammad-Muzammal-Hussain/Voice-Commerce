import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";
import CartCount from './CartCount'
import CartEmpty from './CartEmpty'
import { selectMycartState, selectTotalAmount, selectTotalQuantity, setCartItems, setClosemyCart, setTotalamount } from '../../app/cartSlice'
import CartItem from './CartItem';

export default function Cart() {
  let dispatch = useDispatch()
  const totalQuantity = useSelector(selectTotalQuantity)
  const ifCartState = useSelector(selectMycartState)
  const totalAmount = useSelector(selectTotalAmount)
  const cartItems = useSelector(setCartItems)
  useEffect(() => {
    dispatch(setTotalamount())
  }, [cartItems, dispatch])
  const onCartToggle = () => {
    dispatch(
      setClosemyCart({
        cartState: false
      })
    )
  }

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 bottom-0 blur-effect-theme h-screen duration-500 ${ifCartState ? 'opacity-100 translate-x-0 visible' : 'opacity-0 invisible translate-x-8'}  z-[250] w-full `}>
        <div className={`blur-effect-theme absolute right-0 h-screen max-w-xl duration-500 ${ifCartState ? 'opacity-100 translate-x-0 visible' : 'opacity-0 invisible translate-x-8'} w-full`}>
          <CartCount totalQuantity={totalQuantity}
            onCartToggle={onCartToggle}
          />
          {cartItems?.length === 0 ?
            <CartEmpty
              onCartToggle={onCartToggle}
            /> : <div className='pb-5'>
              <div className='h-[80vh] overflow-y-scroll scroll-smooth scroll-hidden py-3'>
                {
                  cartItems.map((item, i) => {
                    return (
                      <CartItem key={i} item={item} />
                    )
                  })
                }
              </div>
              <div className='fixed bottom-0 w-full px-5 py-2  bg-white left-0 right-0 z-[100]'>
                <div className='flex justify-between'>
                  <h1 className='font-semibold'>SUBTOTAL</h1>
                  <button className='bg-black text-white rounded p-1 md:text-sm'>${totalAmount}</button>
                </div>
                <p className='font-medium text-center md:text-sm pb-2'>Taxes and Shipping Will Calculate At Shipping</p>
                <button className='bg-black w-full text-white rounded p-1'>Check Out</button>
              </div>
            </div>



          }

        </div>
      </div>
    </>
  )
}
