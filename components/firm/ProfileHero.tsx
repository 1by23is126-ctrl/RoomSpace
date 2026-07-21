'use client'

import React from 'react'
import { motion } from 'framer-motion'
import ImagePlaceholder from '@/components/ImagePlaceholder'

export default function ProfileHero({ profile }: { profile: any }) {
  return (
    <section className="relative bg-brand-bg border-b border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7">
            <div className="text-7xl md:text-[140px] font-black leading-[0.82] tracking-tight mb-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                {profile.name.split(' ').slice(0,2).join('\n')}
              </motion.div>
            </div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-lg text-brand-secondary max-w-xl">
              {profile.tagline}
            </motion.p>

            <div className="mt-8 flex gap-4 items-center">
              <motion.button whileHover={{ scale: 1.03 }} className="px-6 py-3 bg-brand-primary text-brand-bg font-black rounded-xl">
                Book Consultation
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} className="px-6 py-3 border border-subtle text-brand-white rounded-xl">
                View Portfolio
              </motion.button>
            </div>

            <div className="mt-8 flex gap-8 text-sm text-brand-secondary">
              <div>
                <div className="font-black text-2xl">{profile.completedProjects}</div>
                <div className="uppercase tracking-wider">Projects</div>
              </div>
              <div>
                <div className="font-black text-2xl text-brand-primary">{profile.startingBudget}</div>
                <div className="uppercase tracking-wider">Starting</div>
              </div>
              <div>
                <div className="font-black text-2xl">{profile.teamSize}</div>
                <div className="uppercase tracking-wider">Team</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <ImagePlaceholder className="rounded-3xl border border-subtle h-96 md:h-[420px]" iconSize={36} />
          </div>
        </div>
      </div>
    </section>
  )
}
