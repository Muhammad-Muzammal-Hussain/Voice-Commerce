import React from 'react'
import Items from './Items'

export default function TopRatedSales({toprateslaes:{title,items}}) {
  return (
    <>
      <div>
        <h1>{title}</h1>
        {
            items.map((item,index)=>{
                return (
                    <Items {...item} key={index} />
                )
            })
        }
      </div>
    </>
  )
}
