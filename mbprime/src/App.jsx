import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About' // New About Section
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Amenities from './components/Amenities'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Footer from './components/Footer'
import SEO from './components/SEO'

function App() {
  return (
    <div className="app">
      <SEO />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Amenities />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  )
}

export default App
