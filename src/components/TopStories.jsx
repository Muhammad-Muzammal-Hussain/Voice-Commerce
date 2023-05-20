import React from 'react'
import '@splidejs/splide/css';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { HashtagIcon, HeartIcon } from "@heroicons/react/24/solid";
import { ClockIcon } from "@heroicons/react/24/outline";
import { truncate } from "lodash";


export default function TopStories({story:{title,
    news}}) {
      const splideOptions={
        perPage:4,
        perMove:1,
        type: 'loop',
        rewind: true,
        keyboard: 'global',
        gap: '1rem',
        pagination: false,
        padding:"2rem",
        breakpoints:{
          1200:{perPage:3},
          991:{perPage:2.3},
          768:{perPage:2},
          500:{perPage:1.3},
          425:{perPage:1}
        }
      }
  return (
    <>
      <div className='p-10 pb-10'>
        <h1>{title}</h1>
        <div className='rounded-lg'>
        <Splide options={splideOptions} >
        {
          news.map((newsItem, index)=>{
           return(
            <SplideSlide key={index} className='shadow-md grid pb-4 rounded-br-lg rounded-bl-lg'>
              <div className='grid gap-4 items-center rounded-lg shadow-slate-200 '>
              <div className='overflow-hidden  items-center justify-center '>

                <img src={newsItem.img} alt="img" 
                className='w-full h-auto object-cover rounded-tl-lg shadow-md shadow-slate-200 rounded-tr-lg'
                 />
              </div>
              <div className='p-3'>

              <div className='flex items-center gap-0.5 text-xs pb-4'>
              <HeartIcon className='w-6 text-red-500'/>
              <p className='
              font-bold'>{newsItem.like}</p>
                <div className="flex items-center gap-0.5">
                  
              <ClockIcon
                className='w-10'
              />
              <div className='flex w-full gap-1'>

              <p className='font-bold'>{newsItem.time}</p>
                </div>
              <div className="flex items-center gap-0.5  ">

              <HashtagIcon className='icon-style text-blue-600'/>
              <p className='font-bold text-blue-600'>
              {newsItem.by}
              </p>
              </div>
              </div>
              </div>
              <div className="grid items-center justify-items-start ">
                    <h1 className="text-base font-semibold lg:text-sm">{newsItem.title}</h1>
                    <p className="text-sm text-justify lg:text-xs">{truncate(newsItem.text, {length: 175})}</p>
                  </div>

              </div>
              <div className="flex items-center justify-center px-4 w-full">
                    <a href={newsItem.url} target="_blank" role={"button"} className="w-full bg-gradient-to-b from-slate-900 to-black shadow-md shadow-black text-center text-slate-100 py-1.5 button-theme">{newsItem.btn}</a>
                  </div>
              </div>

            </SplideSlide>
           )
          })
  
        }
</Splide>
        </div>
      </div>
    </>
  )
}
