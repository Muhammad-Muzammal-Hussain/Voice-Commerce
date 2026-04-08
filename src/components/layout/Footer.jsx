import React from 'react'

export default function Footer({ footerAPI: { titles, links } }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-theme text-white pt-12 pb-6' role="contentinfo">
      <div className='container mx-auto px-4'>
        {/* Footer Grid */}
        <div className='grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-8 pb-8'>
          {titles.map((title, index) => (
            <div key={index} className="space-y-4">
              <h3 className='font-semibold text-lg border-b border-white/20 pb-2'>
                {title.title}
              </h3>
              {links[index] && (
                <ul className='space-y-2'>
                  {links[index].map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href={link.url || '#'}
                        className='text-gray-300 hover:text-white transition-colors text-sm md:text-base'
                        aria-label={`Go to ${link.link}`}
                      >
                        {link.link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Copyright Section */}
        <div className='border-t border-white/20 pt-6 text-center'>
          <p className='text-gray-300 text-sm md:text-base'>
            © {currentYear} Muzammal Hussain. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}