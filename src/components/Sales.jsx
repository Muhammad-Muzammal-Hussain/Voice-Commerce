import React from 'react'
import Items from './Items'

export default function Sales({ifExist, endpoint:{title,items}}) {
  return (
    <>
    <div className='p-1 py-10 relative'>

      <h1 className='text-3xl font-bold px-7 '>{title}</h1>
      <div className={`grid  ${ifExist?'grid-cols-4 xl:grid-cols-3  md:grid-cols-2 sm:grid-cols-1':'grid-cols-3   md:grid-cols-2 sm:grid-cols-1' }  gap-5 items-center justify-center p-6 relative`}>

      {
        items.map((items,index)=>{
          return(
            <Items {...items} key={index} ifExist={ifExist}/>
          )
        })
      }
      </div>
    </div>
    </>
  )
}
