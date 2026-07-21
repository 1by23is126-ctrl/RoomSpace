'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  User,
  Calendar,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  Mail,
  Phone,
  Clock,
  MessageCircle,
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import BackButton from '@/components/BackButton'

type Tab = 'overview' | 'consultations' | 'quotes' | 'settings' | 'help'

export default function ProfilePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  }

  const tabs: { id: Tab; label: string; icon: typeof User }[] = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'consultations', label: 'Consultations', icon: Calendar },
    { id: 'quotes', label: 'Quote Requests', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ]

  return (
    <main className="min-h-screen bg-brand-bg">
      <Navigation />
      <BackButton label="Back" fallbackHref="/" />
      <div className="pt-16 pb-20">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start justify-between gap-6 mb-12"
          >
            <div>
              <h1 className="text-5xl md:text-6xl font-black mb-2">My Profile</h1>
              <p className="text-lg text-brand-secondary">Manage your account, consultations, and preferences</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/')}
              className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-lg border border-subtle text-brand-secondary hover:text-red-400 hover:border-red-500/30 transition-colors font-semibold text-sm shrink-0"
            >
              <LogOut size={16} />
              Log Out
            </motion.button>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-4 mb-10 border-b border-subtle pb-6 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-4 py-2 font-semibold transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-brand-primary border-b-2 border-brand-primary'
                      : 'text-brand-secondary hover:text-brand-primary'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </motion.button>
              )
            })}
          </div>

          {/* Content */}
          <motion.div variants={tabVariants} initial="hidden" animate="visible" key={activeTab}>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-black mb-8">Account Overview</h2>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 rounded-xl border border-subtle bg-white/5 flex items-center gap-6"
                >
                  <div className="w-20 h-20 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0">
                    <User size={32} className="text-brand-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-xl mb-1 truncate">Guest User</h3>
                    <p className="text-sm text-brand-secondary flex items-center gap-1.5 mb-1">
                      <Mail size={14} /> guest@roomspace.design
                    </p>
                    <p className="text-sm text-brand-secondary flex items-center gap-1.5">
                      <Phone size={14} /> +91 98765 43210
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 rounded-xl border border-subtle bg-white/5"
                >
                  <h3 className="font-bold text-lg mb-4">Member Since</h3>
                  <p className="text-sm text-brand-secondary">December 2024</p>
                </motion.div>
              </div>
            )}

            {/* Consultations Tab */}
            {activeTab === 'consultations' && (
              <div className="space-y-10">
                <div>
                  <h2 className="text-3xl font-black mb-8">Upcoming Consultations</h2>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-12 text-center rounded-2xl border border-subtle bg-white/5"
                  >
                    <Calendar size={48} className="mx-auto mb-4 text-brand-secondary opacity-50" />
                    <p className="text-lg text-brand-secondary mb-6">No upcoming consultations</p>
                    <a
                      href="/consultation"
                      className="inline-block px-8 py-3 bg-brand-primary text-brand-bg font-bold rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Book Your First Consultation
                    </a>
                  </motion.div>
                </div>

                <div>
                  <h2 className="text-3xl font-black mb-8">Consultation History</h2>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-12 text-center rounded-2xl border border-subtle bg-white/5"
                  >
                    <Clock size={48} className="mx-auto mb-4 text-brand-secondary opacity-50" />
                    <p className="text-lg text-brand-secondary">Past consultations will appear here</p>
                  </motion.div>
                </div>
              </div>
            )}

            {/* Quote Requests Tab */}
            {activeTab === 'quotes' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-black mb-8">Quote Requests</h2>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-12 text-center rounded-2xl border border-subtle bg-white/5"
                >
                  <FileText size={48} className="mx-auto mb-4 text-brand-secondary opacity-50" />
                  <p className="text-lg text-brand-secondary mb-6">No quote requests yet</p>
                  <a
                    href="/marketplace"
                    className="inline-block px-8 py-3 bg-brand-primary text-brand-bg font-bold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Browse Firms
                  </a>
                </motion.div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-black mb-8">Account Settings</h2>

                <div className="space-y-6">
                  {/* Email Preferences */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 rounded-xl border border-subtle bg-white/5"
                  >
                    <h3 className="font-bold text-lg mb-4">Email Preferences</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                        <span className="text-sm">Receive new firm recommendations</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                        <span className="text-sm">Get updates on saved firms</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded" />
                        <span className="text-sm">Marketing and promotional emails</span>
                      </label>
                    </div>
                  </motion.div>

                  {/* Danger Zone */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 rounded-xl border border-red-500/20 bg-red-500/5"
                  >
                    <h3 className="font-bold text-lg mb-4">Danger Zone</h3>
                    <button
                      onClick={() => router.push('/')}
                      className="flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 transition-colors font-semibold"
                    >
                      <LogOut size={18} />
                      Log Out
                    </button>
                  </motion.div>
                </div>
              </div>
            )}

            {/* Help & Support Tab */}
            {activeTab === 'help' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-black mb-8">Help & Support</h2>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <a
                    href="mailto:hello@roomspace.design"
                    className="p-6 rounded-xl border border-subtle bg-white/5 hover:bg-white/10 hover:border-brand-primary/50 transition-colors"
                  >
                    <Mail size={24} className="text-brand-primary mb-3" />
                    <h3 className="font-bold mb-1">Email Support</h3>
                    <p className="text-sm text-brand-secondary">hello@roomspace.design</p>
                  </a>

                  <a
                    href="tel:+918040051234"
                    className="p-6 rounded-xl border border-subtle bg-white/5 hover:bg-white/10 hover:border-brand-primary/50 transition-colors"
                  >
                    <Phone size={24} className="text-brand-primary mb-3" />
                    <h3 className="font-bold mb-1">Call Us</h3>
                    <p className="text-sm text-brand-secondary">+91 (80) 4005-1234</p>
                  </a>

                  <div className="p-6 rounded-xl border border-subtle bg-white/5 sm:col-span-2">
                    <MessageCircle size={24} className="text-brand-primary mb-3" />
                    <h3 className="font-bold mb-1">Frequently Asked Questions</h3>
                    <p className="text-sm text-brand-secondary">
                      Answers to common questions about bookings, quotes, and working with design studios are
                      coming soon.
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
