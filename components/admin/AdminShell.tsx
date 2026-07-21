'use client'

import React, { useState } from 'react'
import UserManagement from './UserManagement'
import FirmVerification from './FirmVerification'
import AdminAnalytics from './AdminAnalytics'
import Reports from './Reports'
import PaymentsMgmt from './PaymentsMgmt'
import Moderation from './Moderation'
import MarketplaceSettings from './MarketplaceSettings'

export default function AdminShell() {
  const [view, setView] = useState('overview')

  const tabs = [
    'Overview',
    'Users',
    'Firms',
    'Payments',
    'Moderation',
    'Marketplace',
    'Analytics',
    'Reports',
  ]

  return (
    <div className="px-6 md:px-12 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-black mb-6">Admin Control Panel</h1>
        <div className="flex gap-2 overflow-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setView(t.toLowerCase())}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                view === t.toLowerCase()
                  ? 'bg-brand-primary text-brand-bg'
                  : 'border border-subtle text-brand-secondary hover:border-brand-primary/50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-3 space-y-6">
          {view === 'overview' && (
            <>
              <AdminAnalytics /> <UserManagement limit={3} /> <FirmVerification limit={3} />
            </>
          )}
          {view === 'users' && <UserManagement />}
          {view === 'firms' && <FirmVerification />}
          {view === 'payments' && <PaymentsMgmt />}
          {view === 'moderation' && <Moderation />}
          {view === 'marketplace' && <MarketplaceSettings />}
          {view === 'analytics' && <AdminAnalytics expand />}
          {view === 'reports' && <Reports />}
        </div>

        <aside className="md:col-span-1 sticky top-20">
          <div className="p-4 border border-subtle rounded-2xl bg-brand-bg/20 space-y-3">
            <h4 className="font-black">Quick Stats</h4>
            <div>
              <div className="text-2xl font-black">847</div>
              <div className="text-xs text-brand-secondary">Total Users</div>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black">234</div>
              <div className="text-xs text-brand-secondary">Firms</div>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black">₹4.56Cr</div>
              <div className="text-xs text-brand-secondary">GMV</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
