import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hero from './components/Hero'
import { heroapi, highlight, popularsales, toprateslaes, sneaker, story, footerAPI } from './data/data'
import Sales from './components/product/Sales'
import Highlight from './components/product/Highlight'
import Features from './components/product/Features'
import TopStories from './components/product/TopStories'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import Cart from './components/cart/Cart'
import ProductSkeleton from './components/skeleton/ProductSkeleton'

// Lazy load for better performance
const Signup = lazy(() => import('./components/Signup/Signup'))
const Login = lazy(() => import('./components/Login/Login'))
const Speechly = lazy(() => import('./pages/Speechly/Speechly'))
const SpeechProducts = lazy(() => import('./pages/Speechly/SpeechProducts'))

export default function App() {
  return (
    <BrowserRouter>
      <Header heroapi={heroapi} />
      <Cart />

      <Routes>
        <Route path='/signup' element={
          <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
            <Signup />
          </Suspense>
        } />

        <Route path='/login' element={
          <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
            <Login />
          </Suspense>
        } />

        <Route path='/' element={
          <main className="overflow-hidden">
            <Hero heroapi={heroapi} />
            <Sales endpoint={popularsales} />
            <Highlight highlight={highlight} />
            <Sales endpoint={toprateslaes} ifExist />
            <Features sneaker={sneaker} />
            <TopStories story={story} />
            <Footer footerAPI={footerAPI} />
          </main>
        } />

        <Route path='/speechly' element={
          <Suspense fallback={<ProductSkeleton count={4} />}>
            <Speechly toprateslaes={toprateslaes} />
          </Suspense>
        } />

        <Route path='/speechproducts' element={
          <Suspense fallback={<ProductSkeleton count={6} />}>
            <SpeechProducts />
          </Suspense>
        } />
      </Routes>
    </BrowserRouter>
  )
}