import React from 'react'
import Hero from './components/Hero'
import { heroapi, highlight, popularsales, toprateslaes,sneaker, story,footerAPI } from './data/data'
import Sales from './components/Sales'
import Highlight from './components/Highlight'
import Features from './components/Features'
import TopStories from './components/TopStories'
import Footer from './components/Footer'
import Header from './components/Header/Header'
import Cart from './components/Cart/Cart'
// import TopRatedSales from './components/TopRatedSales'

export default function App() {
  return (
    <>
      <Header heroapi={heroapi}/>
    <Cart/>
      <main>
        <Hero heroapi={heroapi}/>
        <Sales endpoint={popularsales} />
        <Highlight highlight={highlight}/>
        <Sales endpoint={toprateslaes} ifExist/>
        <Features sneaker={sneaker}/>
        <TopStories story={story}/>
        <Footer footerAPI={footerAPI}/>
      </main>
    </>
  )
}
