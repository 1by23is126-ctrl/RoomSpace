'use client'

import React, { useState } from 'react'

export default function MarketplaceSettings() {
  const [activeTab, setActiveTab] = useState('categories')

  const categories = ['Modern', 'Minimalist', 'Luxury', 'Eclectic', 'Warm', 'Scandinavian']
  const cities = ['Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield', 'Electronic City', 'Jayanagar', 'JP Nagar', 'Rajajinagar', 'Yelahanka', 'Hebbal', 'Malleshwaram', 'Banashankari', 'Sarjapur Road', 'Bellandur', 'Marathahalli', 'RR Nagar', 'Basavanagudi']
  const coupons = [
    { code: 'SUMMER20', discount: '20%', status: 'Active', usage: 342 },
    { code: 'WELCOME10', discount: '10%', status: 'Active', usage: 1204 },
    { code: 'VIP25', discount: '25%', status: 'Inactive', usage: 52 },
  ]
  const banners = [
    { id: 1, title: 'Summer Sale', status: 'Active' },
    { id: 2, title: 'New Designers', status: 'Scheduled' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-6">
        {['Categories', 'Cities', 'Coupons', 'Banners'].map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t.toLowerCase())}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === t.toLowerCase()
                ? 'bg-brand-primary text-brand-bg'
                : 'border border-subtle text-brand-secondary'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'categories' && (
        <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
          <h3 className="text-2xl font-black mb-4">Style Categories</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <div key={c} className="px-4 py-2 border border-subtle/30 rounded-full text-sm hover:border-brand-primary/50 cursor-pointer">
                {c}
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'cities' && (
        <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
          <h3 className="text-2xl font-black mb-4">Cities</h3>
          <div className="grid grid-cols-2 gap-2">
            {cities.map((c) => (
              <div key={c} className="p-3 border border-subtle/30 rounded-lg text-sm hover:border-brand-primary/50 cursor-pointer">
                {c}
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'coupons' && (
        <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
          <h3 className="text-2xl font-black mb-4">Coupons</h3>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-brand-secondary border-b border-subtle/30">
                <tr>
                  <th className="text-left py-2">Code</th>
                  <th className="text-left py-2">Discount</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-left py-2">Usage</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((c) => (
                  <tr key={c.code} className="border-b border-subtle/20">
                    <td className="py-3 font-bold">{c.code}</td>
                    <td className="py-3">{c.discount}</td>
                    <td className="py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded ${c.status === 'Active' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/10'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 text-brand-secondary">{c.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === 'banners' && (
        <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
          <h3 className="text-2xl font-black mb-4">Marketing Banners</h3>
          <div className="space-y-3">
            {banners.map((b) => (
              <div key={b.id} className="p-4 border border-subtle/30 rounded-lg flex items-center justify-between">
                <div className="font-bold">{b.title}</div>
                <span className={`text-xs font-bold px-2 py-1 rounded ${b.status === 'Active' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-white/20 text-white'}`}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
