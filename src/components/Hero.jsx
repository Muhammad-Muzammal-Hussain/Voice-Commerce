import React, { useState, useEffect } from 'react'
import './Hero.css'
import Clip from '../utils/Clip'
import SocialLink from '../utils/SocialLink'

const Hero = ({ heroapi: { title, subtitle, btntext, img, sociallinks, videos } }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [activeVideo, setActiveVideo] = useState(null)

  // Preload hero image
  useEffect(() => {
    const image = new Image()
    image.src = img
    image.onload = () => setImageLoaded(true)
  }, [img])

  const handleVideoHover = (clip) => {
    setActiveVideo(clip)
  }

  return (
    <section className="relative h-auto w-auto flex flex-col" aria-label="Hero section">
      {/* Background Gradient */}
      <div className="bg-theme clip-path h-[85vh] lg:h-[75vh] md:h-[65vh] sm:h-[55vh] w-auto absolute top-0 left-0 right-0 opacity-100 z-10"></div>
      
      {/* Main Content */}
      <div className="relative opacity-100 z-20 grid items-center justify-items-center nike-container">
        <div className="grid items-center justify-items-center mt-28 md:mt-24">
          {/* Text Content with Animation */}
          <h1 className="text-6xl lg:text-5xl md:text-4xl sm:text-3xl xsm:text-2xl font-extrabold filter drop-shadow-sm text-slate-200 slide-in-blurred-top">
            {title}
          </h1>
          <h1 className="text-6xl lg:text-5xl md:text-4xl sm:text-3xl xsm:text-2xl font-extrabold filter drop-shadow-sm text-slate-200 slide-in-blurred-top animation-delay-200">
            {subtitle}
          </h1>
          
          {/* CTA Button */}
          <button 
            type='button' 
            className='button-theme bg-slate-200 shadow-slate-200 rounded-xl my-5 hover:scale-105 transition-transform duration-300 active:scale-95'
            aria-label={btntext}
          >
            {btntext}
          </button>
          
          {/* Video Clips Sidebar */}
          <div className='grid items-center gap-5 md:gap-3 absolute top-[33vh] lg:top-[27vh] left-[11%] xl:left-0 w-auto h-auto'>
            {videos?.map((val, i) => (
              <div 
                key={i}
                onMouseEnter={() => handleVideoHover(val.clip)}
                onMouseLeave={() => setActiveVideo(null)}
              >
                <Clip
                  imgsrc={val.imgsrc}
                  clip={val.clip}
                  isActive={activeVideo === val.clip}
                />
              </div>
            ))}
          </div>
          
          {/* Social Links Sidebar */}
          <div className='grid items-center absolute top-[33vh] lg:top-[27vh] right-0 gap-3'>
            {sociallinks?.map((val, i) => (
              <SocialLink
                key={i}
                icon={val.icon}
                href={val.href}
                ariaLabel={`Visit our ${val.icon} page`}
              />
            ))}
          </div>
        </div>
        
        {/* Hero Image with Lazy Loading */}
        <div className='flex items-center'>
          {!imageLoaded && (
            <div className="w-[45vh] h-[45vh] bg-gray-300 animate-pulse rounded-full"></div>
          )}
          <img
            src={img}
            alt='Hero product showcase'
            className={`w-auto h-[45vh] lg:h-[35vh] md:h-[31vh] sm:h-[21vh] xsm:h-[19vh] transitions-theme -rotate-[25deg] hover:rotate-0 cursor-pointer object-fill transition-all duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading="eager"
            onLoad={() => setImageLoaded(true)}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero