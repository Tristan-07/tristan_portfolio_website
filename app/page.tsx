'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import Timeline from '@/components/Timeline'
import Stats from '@/components/Stats'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Loading from '@/components/Loading'
import BackToTop from '@/components/BackToTop'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main>
      <AnimatePresence mode="wait">
        {loading && <Loading key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          
          <Hero />
          
          <About />
          
          <Skills />
          
          <Services />
          
          <Portfolio />
          
          <Testimonials />
          
          <Timeline />
          
          <Stats />
          
          <Contact />
          
          <Footer />
          
          <BackToTop />
        </>
      )}
    </main>
  )
}
