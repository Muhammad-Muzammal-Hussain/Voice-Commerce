import React from 'react'
import '@splidejs/splide/css'
import { Splide, SplideSlide } from '@splidejs/react-splide'
import { HashtagIcon, HeartIcon } from "@heroicons/react/24/solid"
import { ClockIcon } from "@heroicons/react/24/outline"
import { truncate } from "lodash"

export default function TopStories({ story: { title, news } }) {
  const splideOptions = {
    perPage: 4,
    perMove: 1,
    type: 'loop',
    rewind: true,
    keyboard: 'global',
    gap: '1.5rem',
    pagination: false,
    padding: { left: '2rem', right: '2rem' },
    breakpoints: {
      1200: { perPage: 3 },
      991: { perPage: 2.3 },
      768: { perPage: 2, gap: '1rem' },
      500: { perPage: 1.3, gap: '0.8rem' },
      425: { perPage: 1, padding: { left: '1rem', right: '1rem' } }
    },
    autoplay: true,
    interval: 5000,
    pauseOnHover: true,
  }

  return (
    <section className='py-16 bg-gray-50' aria-label="Top stories section">
      <div className='container mx-auto px-4'>
        <h2 className='text-4xl font-bold text-center mb-12'>{title}</h2>
        
        <Splide options={splideOptions} aria-label="Top stories carousel">
          {news.map((newsItem, index) => (
            <SplideSlide key={index}>
              <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                {/* Image Container */}
                <div className='overflow-hidden h-48'>
                  <img
                    src={newsItem.img}
                    alt={newsItem.title}
                    className='w-full h-full object-cover hover:scale-110 transition-transform duration-700'
                    loading="lazy"
                  />
                </div>

                {/* Content Container */}
                <div className='p-6 flex-1 flex flex-col'>
                  {/* Meta Information */}
                  <div className='flex items-center gap-4 text-sm mb-4 flex-wrap'>
                    <div className='flex items-center gap-1'>
                      <HeartIcon className='w-5 text-red-500' />
                      <span className='font-medium'>{newsItem.like}</span>
                    </div>
                    
                    <div className='flex items-center gap-1'>
                      <ClockIcon className='w-5 text-gray-500' />
                      <span className='font-medium'>{newsItem.time}</span>
                    </div>
                    
                    <div className='flex items-center gap-1'>
                      <HashtagIcon className='w-5 text-blue-500' />
                      <span className='font-medium text-blue-500'>{newsItem.by}</span>
                    </div>
                  </div>

                  {/* Title and Description */}
                  <h3 className='text-xl font-semibold mb-3 line-clamp-2'>{newsItem.title}</h3>
                  <p className='text-gray-600 text-sm mb-4 flex-1 line-clamp-3'>
                    {truncate(newsItem.text, { length: 150 })}
                  </p>

                  {/* Read More Button */}
                  <a
                    href={newsItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-b from-slate-900 to-black text-white text-center py-3 rounded-lg hover:from-slate-800 hover:to-gray-900 transition-all transform hover:scale-105 active:scale-95"
                    aria-label={`Read more about ${newsItem.title}`}
                  >
                    {newsItem.btn}
                  </a>
                </div>
              </article>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  )
}