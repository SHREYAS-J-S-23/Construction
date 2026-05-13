import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Services from '../Components/Services'
import Projects from '../Components/Projects'
import Testimonials from '../Components/Testimonals'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default Home
