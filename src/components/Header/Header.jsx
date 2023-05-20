import React, { useEffect, useState } from 'react'
import './Header.css'
import { HeartIcon, MagnifyingGlassIcon, ShoppingBagIcon } from '@heroicons/react/24/outline'
import { useDispatch, useSelector } from 'react-redux'
import { selectTotalQuantity, setOpenmyCart, setTotalamount } from '../../app/CartSlice'
export default function Header({heroapi:{logoimg}}) {
  const dispatch=useDispatch()
  const [navState,setNavState]=useState(false)
  const totalQuantity=useSelector(selectTotalQuantity)
  const onCartToggle = () => {
    dispatch(
      setOpenmyCart({
        cartState:true
      })
    )
  }
  
  const onScroll = () => {
    if(scrollY>30){
      setNavState(true)
    }else{
      setNavState(false)
    }
  }
  
  useEffect(()=>{
   window.addEventListener("scroll",onScroll)
   return ()=>{
    window.removeEventListener("scroll",onScroll)
   }

  },[])
  return (
    <>
    <header className={`${!navState?'absolute top-7 left-0 right-0 z-30' :'fixed top-0 left-0 right-0 z-30  py-3 blur-effect-theme opacity-100 justify-center items-center'}`}>

     <div className="flex justify-between m-auto nike-container">
        <img src={logoimg} className={`w-16
          ${navState && "filter brightness-0"}
          `} alt="img" /> 
       <ul className='flex gap-3'>
        <li><MagnifyingGlassIcon
          className={`icon-style
          ${navState && "text-slate-900 transition-all duration-300"}
          `}
        /></li>
        <li><HeartIcon className={`icon-style
          ${navState && "text-slate-900 transition-all duration-300"}
          `}/></li>
        <li className='relative'><button
        onClick={onCartToggle} >
          <ShoppingBagIcon
            className={`icon-style
          ${navState && "text-slate-900 transition-all duration-300"}
          `}
          />
          <div className={`${!navState?'bg-white text-black':'bg-black text-white shadow-lg transition-effect-theme'}  rounded-full h-4 w-4 text-center flex items-center justify-center md:text-sm absolute top-5 left-2`}>
  {totalQuantity?totalQuantity:0}
          </div>
        </button></li>
       </ul>

     </div> 
    </header>
    </>
  )
}
