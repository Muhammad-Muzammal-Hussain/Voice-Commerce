import React, { useEffect, useState } from 'react'
import './Header.css'
import { MagnifyingGlassIcon, ShoppingBagIcon, UserCircleIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useDispatch, useSelector } from 'react-redux'
import { selectTotalQuantity, setOpenmyCart } from '../../app/CartSlice'
import { Link, useLocation } from 'react-router-dom'

export default function Header({ heroapi: { logoimg } }) {
  const dispatch = useDispatch()
  const [navState, setNavState] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const totalQuantity = useSelector(selectTotalQuantity)
  const location = useLocation()

  const onCartToggle = () => {
    dispatch(setOpenmyCart({ cartState: true }))
  }

  const onScroll = () => {
    if (window.scrollY > 30) {
      setNavState(true)
    } else {
      setNavState(false)
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location])

  const navLinks = [
    { path: '/', name: 'Home' },
    { path: '/speechly', name: 'Voice Search' },
    { path: '/speechproducts', name: 'Products' },
    { path: '/signup', name: 'Join Now' }
  ]

  return (
    <>
      <header className={`header ${navState ? 'scrolled' : ''}`}>
        <div className="flex justify-between items-center m-auto nike-container">
          {/* Logo */}
          <Link to='/' className="logo-container">
            <img 
              src={logoimg} 
              className='logo dark' 
              alt="Nike Logo" 
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Icons Section */}
          <ul className='icons-header'>
            <li>
              <Link to='/speechly' className="icon-link">
                <MagnifyingGlassIcon
                  className={`icon-style ${navState ? 'dark' : 'light'}`}
                />
              </Link>
            </li>
            
            <li>
              <Link to='/signup' className="icon-link">
                <UserCircleIcon
                  className={`icon-style ${navState ? 'dark' : 'light'}`}
                />
              </Link>
            </li>
            
            <li className='cart-icon-container'>
              <button onClick={onCartToggle} className="cart-button">
                <ShoppingBagIcon
                  className={`icon-style ${navState ? 'dark' : 'light'}`}
                />
                {totalQuantity > 0 && (
                  <span className={`cart-badge ${navState ? 'dark' : 'light'}`}>
                    {totalQuantity}
                  </span>
                )}
              </button>
            </li>

            {/* Mobile Menu Toggle */}
            <li className="mobile-menu-toggle">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="menu-toggle-button"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className={`icon-style ${navState ? 'dark' : 'light'}`} />
                ) : (
                  <Bars3Icon className={`icon-style ${navState ? 'dark' : 'light'}`} />
                )}
              </button>
            </li>
          </ul>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <img src={logoimg} className="mobile-logo" alt="Nike Logo" />
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="close-menu"
          >
            <XMarkIcon className="icon-style dark" />
          </button>
        </div>
        
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link 
                to={link.path} 
                className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-footer">
          <p className="mobile-menu-text">Follow Us</p>
          <div className="social-icons">
            {/* Add your social icons here */}
          </div>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </>
  )
}