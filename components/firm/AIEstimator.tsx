'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

const steps = ['Which room?', 'Budget?', 'Style?', 'Timeline?']
const rooms = ['Bedroom', 'Kitchen', 'Living', 'Office']
const budgets = ['₹5L-₹10L', '₹10L-₹15L', '₹15L-₹25L', '₹25L+']
const styles = ['Modern', 'Minimalist', 'Warm', 'Luxury', 'Eclectic']
const timelines = ['3–5 wks', '6–8 wks', '8–12 wks', '12+ wks']

interface EstimateResult {
  low: number
  high: number
  unit: string
}

export default function AIEstimator({ onResult }: { onResult?: (r: EstimateResult) => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<{ room?: string; budget?: string; style?: string; timeline?: string }>({})
  const [animating, setAnimating] = useState(false)
  const [result, setResult] = useState<EstimateResult | null>(null)

  function choose(key: 'room' | 'budget' | 'style' | 'timeline', value: string) {
    setAnswers((s) => ({ ...s, [key]: value }))
    setAnimating(true)
    setTimeout(() => {
      setAnimating(false)
      setStep((s) => s + 1)
    }, 380)
  }

  function goBack() {
    setStep((s) => Math.max(0, s - 1))
  }

  function reset() {
    setAnswers({})
    setResult(null)
    setStep(0)
  }

  // Compute the estimate once, when the final step is reached, instead of on
  // every render (avoids the random range re-rolling on unrelated re-renders).
  useEffect(() => {
    if (step < steps.length) return

    const baseOptions: Record<string, number> = {
      '₹5L-₹10L': 7.5,
      '₹10L-₹15L': 12,
      '₹15L-₹25L': 20,
      '₹25L+': 40,
    }
    const base = answers.budget ? baseOptions[answers.budget] || 10 : 10
    let factor = 1
    if (answers.room === 'Kitchen') factor = 1.8
    if (answers.style === 'Luxury') factor = 2.2
    if (answers.timeline === '3–5 wks') factor *= 1.15

    const low = Math.round(base * factor)
    const high = Math.round(low * 1.65)
    const next = { low, high, unit: 'L' }
    setResult(next)
    onResult?.(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const options = step === 0 ? rooms : step === 1 ? budgets : step === 2 ? styles : timelines
  const optionKey = step === 0 ? 'room' : step === 1 ? 'budget' : step === 2 ? 'style' : 'timeline'

  return (
    <div className="mt-12 p-6 md:p-8 rounded-3xl border border-subtle bg-brand-bg/50 relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-black">Instant Estimate</h3>
        <div className="text-xs text-brand-secondary">AI-powered conversation</div>
      </div>

      {step < steps.length && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {step > 0 && (
                <button
                  onClick={goBack}
                  aria-label="Go back"
                  className="p-1.5 -ml-1.5 rounded-lg text-brand-secondary hover:text-brand-white transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
              )}
              <span className="text-sm text-brand-secondary">{steps[step]}</span>
            </div>
            <span className="text-xs text-brand-secondary">
              Step {step + 1} of {steps.length}
            </span>
          </div>

          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-3"
          >
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => choose(optionKey, opt as string)}
                className={`px-4 py-3 text-sm font-semibold rounded-xl border whitespace-nowrap transition-colors ${
                  answers[optionKey] === opt ? 'border-brand-primary text-brand-primary' : 'border-subtle'
                } ${animating ? 'opacity-60' : 'hover:border-brand-primary/50'}`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        </div>
      )}

      {step >= steps.length && result && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-bg border border-subtle">
            <div className="text-sm text-brand-secondary mb-2">
              Estimated cost for a {answers.room} ({answers.style})
            </div>
            <div className="flex items-baseline gap-3">
              <div className="text-4xl md:text-6xl font-black">₹{result.low}L</div>
              <div className="text-brand-secondary">—</div>
              <div className="text-2xl md:text-3xl font-bold">₹{result.high}L</div>
            </div>
            <div className="mt-4 text-sm text-brand-secondary">
              Timeline: {answers.timeline} • Confidence: 82%
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/consultation"
                className="px-6 py-3 bg-brand-primary text-brand-bg font-black rounded-xl text-center hover:bg-brand-white transition-colors"
              >
                Request Quote
              </Link>
              <button onClick={reset} className="px-6 py-3 border border-subtle rounded-xl hover:border-brand-primary/50 transition-colors">
                Run Again
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
