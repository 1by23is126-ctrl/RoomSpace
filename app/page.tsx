'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import ProjectCards from '@/components/ProjectCards'
import WhyChooseUs from '@/components/WhyChooseUs'
import HowItWorks from '@/components/HowItWorks'
import TrendingProjects from '@/components/TrendingProjects'
import FeaturedDesigners from '@/components/FeaturedDesigners'
import FeaturedProjects from '@/components/FeaturedProjects'
import RoomInspiration from '@/components/RoomInspiration'
import ClientTransformations from '@/components/ClientTransformations'
import Testimonials from '@/components/Testimonials'
import BudgetEstimator from '@/components/BudgetEstimator'
import Footer from '@/components/Footer'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return null
  }

  return (
    <main className="bg-brand-bg overflow-hidden">
      <Navigation />
      <Hero />
      <ProjectCards />
      <WhyChooseUs />
      <HowItWorks />
      <TrendingProjects />
      <FeaturedDesigners />
      <FeaturedProjects />
      <RoomInspiration />
      <ClientTransformations />
      <Testimonials />
      <BudgetEstimator />
      <Footer />
    </main>
  )
}
