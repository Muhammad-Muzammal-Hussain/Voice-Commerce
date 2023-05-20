import React from 'react'

export default function Footer({footerAPI:{titles
    ,links}}) {
  return (
    <>
      <div className='p-5 bg-theme text-white '>
         <div className=' grid grid-cols-3 nike-container'>
         {
         titles.map((title,index)=>{
       return(

            <h1 className='font-semibold pb-6'>{title.title}</h1>
       )
         })
         }
            {
                links.map((link,index)=>{
                    return(
                        <ul className='md:text-sm'>

                        {

                       link.map((list,i)=>{
                        return(
                            <li className=''>{list.link}</li>
                        )
                       })
                        }
                        </ul>
                    )
                })
            }
         </div>
         <p className='text-center pt-4'>Copyright© All Reserved Rights Muzammal 2023</p>
      </div>
    </>
  )
}
