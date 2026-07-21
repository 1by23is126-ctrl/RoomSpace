'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import BackButton from '@/components/BackButton'
import ProfileHero from '@/components/firm/ProfileHero'
import AIEstimator from '@/components/firm/AIEstimator'
import ImagePlaceholder from '@/components/ImagePlaceholder'
import { getProfile } from '@/data/firmProfiles'

export default function FirmProfilePage() {
  const params = useParams()
  const id = params?.id || ''
  const profile = getProfile(id)

  if (!profile) {
    return (
      <main className="min-h-screen bg-brand-bg text-brand-white">
        <Navigation />
        <BackButton label="Back to Marketplace" fallbackHref="/marketplace" />
        <div className="max-w-4xl mx-auto px-6 py-32 text-center">
          <h2 className="text-4xl font-black mb-4">Studio not found</h2>
          <p className="text-brand-secondary">We couldn't find the studio you're looking for.</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-brand-bg text-brand-white">
      <Navigation />
      <BackButton label="Back to Marketplace" fallbackHref="/marketplace" />
      <ProfileHero profile={profile} />

      <section className="px-6 md:px-12 py-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Story + Timeline + Services */}
        <div className="md:col-span-2">
          <h3 className="text-4xl font-black mb-6">Story</h3>
          <p className="text-lg text-brand-secondary leading-relaxed mb-8">{profile.story}</p>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">Timeline</h4>
            <div className="flex flex-col gap-3">
              {profile.timeline.map((t: any) => (
                <div key={t.year} className="flex items-center gap-4">
                  <div className="text-brand-primary font-black text-lg w-20">{t.year}</div>
                  <div className="text-sm text-brand-secondary">{t.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">Services</h4>
            <div className="flex flex-wrap gap-3">
              {profile.services.map((s: string) => (
                <div key={s} className="px-4 py-2 border border-subtle rounded-full text-sm">{s}</div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">Before / After</h4>
            <div className={`grid grid-cols-1 gap-6 ${profile.beforeAfter.length > 1 ? 'md:grid-cols-2' : 'md:max-w-md'}`}>
              {profile.beforeAfter.map((b: any, i: number) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-subtle">
                  <ImagePlaceholder className="h-48" />
                  <div className="p-4">
                    <h5 className="font-black">{b.title}</h5>
                    <p className="text-sm text-brand-secondary mt-2">A complete transformation through thoughtful design.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">Process</h4>
            <ol className="list-decimal list-inside text-brand-secondary space-y-3">
              <li>Discovery & brief</li>
              <li>Concept & mood</li>
              <li>Design development</li>
              <li>Procurement & installation</li>
            </ol>
          </div>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">Videos</h4>
            <div className={`grid grid-cols-1 gap-4 ${profile.videos.length > 1 ? 'md:grid-cols-2' : 'md:max-w-md'}`}>
              {profile.videos.map((v: string, i: number) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-subtle h-48 bg-black">
                  <iframe className="w-full h-full" src={v} title={`video-${i}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">Reviews</h4>
            <div className="space-y-4">
              {profile.reviews.map((r: any, i: number) => (
                <div key={i} className="p-4 border border-subtle rounded-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-bold">{r.name}</div>
                    <div className="text-sm text-brand-secondary">{r.rating} ★</div>
                  </div>
                  <div className="text-brand-secondary">{r.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-2xl font-black mb-4">FAQ</h4>
            <div className="space-y-3">
              {profile.faqs.map((f: any, i: number) => (
                <details key={i} className="p-4 border border-subtle rounded-2xl">
                  <summary className="font-bold cursor-pointer">{f.q}</summary>
                  <div className="mt-2 text-brand-secondary">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: AI Estimator + Book CTA */}
        <aside className="md:col-span-1">
          <div className="sticky top-32">
            <AIEstimator />

            <div className="mt-8 p-6 border border-subtle rounded-2xl">
              <h4 className="text-xl font-black mb-4">Book a Consultation</h4>
              <p className="text-sm text-brand-secondary mb-4">Schedule a 30-minute call to review scope and timeline.</p>
              <button className="w-full px-6 py-3 bg-brand-primary text-brand-bg font-black rounded-xl">Book Now</button>
            </div>
          </div>
        </aside>
      </section>

      <Footer />
    </main>
  )
}
