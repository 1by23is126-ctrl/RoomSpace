'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, DollarSign, Lightbulb, Upload, Check } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import BackButton from '@/components/BackButton'

export default function BookConsultationPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    propertyType: '',
    budget: '',
    date: '',
    requirements: '',
    inspirationImages: null,
    name: '',
    email: '',
    phone: '',
  })

  const propertyTypes = ['Apartment', 'House', 'Office', 'Retail', 'Hotel', 'Restaurant']
  const budgetRanges = ['₹5L - ₹10L', '₹10L - ₹20L', '₹20L - ₹50L', '₹50L+']

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      setFormData((prev) => ({ ...prev, inspirationImages: files }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 5) {
      setStep(step + 1)
    } else {
      // Submit form
      console.log('Submitting:', formData)
      // Here you would send data to backend
    }
  }

  const steps = [
    { number: 1, title: 'Property Type', icon: Lightbulb },
    { number: 2, title: 'Budget', icon: DollarSign },
    { number: 3, title: 'Schedule', icon: Calendar },
    { number: 4, title: 'Details', icon: Upload },
    { number: 5, title: 'Confirm', icon: Check },
  ]

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <main className="min-h-screen bg-brand-bg">
      <Navigation />
      <BackButton label="Back" fallbackHref="/" />
      <div className="pt-16 pb-20">
        <div className="max-w-2xl mx-auto px-6 md:px-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-5xl md:text-6xl font-black mb-2">Book Your Consultation</h1>
            <p className="text-lg text-brand-secondary">Tell us about your project and find the perfect design partner</p>
          </motion.div>

          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex justify-between items-center gap-2 md:gap-4">
              {steps.map((s, idx) => {
                const Icon = s.icon
                return (
                  <div key={s.number} className="flex items-center gap-2 md:gap-4 flex-1">
                    <motion.div
                      animate={{
                        backgroundColor: step >= s.number ? '#FF4A2A' : '#FFFFFF',
                        color: step >= s.number ? '#FFFFFF' : '#A4A4A4',
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-subtle flex items-center justify-center font-bold"
                    >
                      <Icon size={20} />
                    </motion.div>
                    {idx < steps.length - 1 && (
                      <motion.div
                        animate={{ backgroundColor: step > s.number ? '#FF4A2A' : '#404040' }}
                        transition={{ duration: 0.3 }}
                        className="h-1 flex-1"
                      />
                    )}
                  </div>
                )
              })}
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-brand-secondary">Step {step} of 5</p>
              <h3 className="text-2xl font-black mt-1">{steps[step - 1].title}</h3>
            </div>
          </div>

          {/* Form */}
          <motion.form onSubmit={handleSubmit} variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
            {/* Step 1: Property Type */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <p className="text-lg text-brand-secondary mb-6">What type of property are you designing?</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {propertyTypes.map((type) => (
                    <motion.button
                      key={type}
                      onClick={() => setFormData({ ...formData, propertyType: type })}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-4 rounded-lg font-semibold transition-all border-2 ${
                        formData.propertyType === type
                          ? 'border-brand-primary bg-brand-primary/20 text-brand-primary'
                          : 'border-subtle bg-white/5 text-brand-secondary hover:border-brand-primary/50'
                      }`}
                    >
                      {type}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Budget */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <p className="text-lg text-brand-secondary mb-6">What's your budget range?</p>
                <div className="space-y-3">
                  {budgetRanges.map((range) => (
                    <motion.button
                      key={range}
                      onClick={() => setFormData({ ...formData, budget: range })}
                      whileHover={{ scale: 1.02 }}
                      className={`w-full p-4 rounded-lg font-semibold transition-all border-2 text-left ${
                        formData.budget === range
                          ? 'border-brand-primary bg-brand-primary/20 text-brand-primary'
                          : 'border-subtle bg-white/5 text-brand-secondary hover:border-brand-primary/50'
                      }`}
                    >
                      {range}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Schedule */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <label className="text-lg text-brand-secondary">When would you like to have a consultation?</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-6 py-4 rounded-lg bg-white/10 border border-subtle focus:border-brand-primary focus:outline-none transition-colors"
                />
              </motion.div>
            )}

            {/* Step 4: Details & Inspiration */}
            {step === 4 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="space-y-3">
                  <label className="text-lg text-brand-secondary">Tell us about your requirements</label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleInputChange}
                    placeholder="Describe your vision, style preferences, key requirements..."
                    className="w-full h-24 px-6 py-4 rounded-lg bg-white/10 border border-subtle focus:border-brand-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-lg text-brand-secondary">Upload inspiration images (Optional)</label>
                  <div className="p-8 rounded-lg border-2 border-dashed border-subtle hover:border-brand-primary transition-colors cursor-pointer">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-input"
                    />
                    <label htmlFor="file-input" className="flex flex-col items-center justify-center cursor-pointer">
                      <Upload size={32} className="mb-2 text-brand-primary" />
                      <span className="font-semibold">Click to upload images</span>
                      <span className="text-sm text-brand-secondary mt-1">or drag and drop</span>
                      {formData.inspirationImages && (
                        <span className="text-sm text-brand-primary mt-2">
                          {formData.inspirationImages.length} file(s) selected
                        </span>
                      )}
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 5: Contact & Confirm */}
            {step === 5 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div className="space-y-3">
                  <label className="text-lg text-brand-secondary">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="w-full px-6 py-4 rounded-lg bg-white/10 border border-subtle focus:border-brand-primary focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-lg text-brand-secondary">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className="w-full px-6 py-4 rounded-lg bg-white/10 border border-subtle focus:border-brand-primary focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-lg text-brand-secondary">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-6 py-4 rounded-lg bg-white/10 border border-subtle focus:border-brand-primary focus:outline-none transition-colors"
                  />
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-8">
              {step > 1 && (
                <motion.button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 px-6 py-3 border-2 border-subtle rounded-lg font-bold hover:border-brand-primary/50 transition-colors"
                >
                  Back
                </motion.button>
              )}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-6 py-3 bg-brand-primary text-brand-bg rounded-lg font-bold hover:opacity-90 transition-opacity"
              >
                {step === 5 ? 'Submit Request' : 'Next'}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
      <Footer />
    </main>
  )
}
