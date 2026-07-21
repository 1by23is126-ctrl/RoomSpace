'use client'

import React, { useState } from 'react'

export default function ClientChat() {
  const [messages, setMessages] = useState<any[]>([
    { from: 'client', text: 'Hi, any updates on the design?' },
    { from: 'self', text: 'Just finished the first iteration. Sending mood board now.' },
    { from: 'client', text: 'Great! Looking forward to it.' },
  ])
  const [input, setInput] = useState('')

  function send() {
    if (!input.trim()) return
    setMessages((m) => [...m, { from: 'self', text: input }])
    setInput('')
  }

  return (
    <section className="p-6 rounded-2xl border border-subtle bg-brand-bg/30">
      <h3 className="text-2xl font-black mb-4">Client Chat</h3>
      <div className="bg-black/20 rounded-lg p-4 h-64 overflow-auto space-y-3 mb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'self' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs p-3 rounded-lg ${m.from === 'self' ? 'bg-brand-primary text-brand-bg' : 'bg-white/10'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} className="flex-1 px-3 py-2 rounded-lg bg-black/20 text-sm" placeholder="Message..." />
        <button onClick={send} className="px-4 py-2 bg-brand-primary text-brand-bg rounded-lg font-bold">Send</button>
      </div>
    </section>
  )
}
