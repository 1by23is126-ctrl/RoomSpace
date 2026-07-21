'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, X, MessageCircle, Lightbulb, TrendingUp, Zap } from 'lucide-react'

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<any[]>([
    { from: 'ai', text: 'Hi — how can I help with your project today?' },
  ])
  const [input, setInput] = useState('')

  const suggestions = [
    'Estimate kitchen cost',
    'Suggest materials',
    'Compare prices',
    'Generate checklist',
  ]

  function send() {
    if (!input.trim()) return
    setMessages((m) => [...m, { from: 'user', text: input }])
    setInput('')
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'ai', text: 'Great question! Based on your project parameters, here are my recommendations...' }])
    }, 600)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="fixed bottom-8 right-8 w-96 z-40"
          >
            <div className="p-6 rounded-2xl border border-subtle bg-brand-bg/95 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="p-2 rounded-lg bg-brand-primary/20"
                  >
                    <Lightbulb size={18} className="text-brand-primary" />
                  </motion.div>
                  <h5 className="font-black">AI Assistant</h5>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={18} />
                </motion.button>
              </div>

              {/* Messages */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-h-64 overflow-auto space-y-3 mb-4 pb-4"
              >
                {messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2"
                  >
                    <div className="text-xs font-bold text-brand-secondary uppercase tracking-wide mb-3">Suggestions</div>
                    {suggestions.map((s, i) => (
                      <motion.button
                        key={s}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i }}
                        whileHover={{ x: 4, scale: 1.02 }}
                        onClick={() => {
                          setInput(s)
                        }}
                        className="w-full text-left p-3 rounded-lg border border-subtle/30 bg-white/5 hover:bg-white/10 transition-colors text-sm font-semibold"
                      >
                        {s}
                      </motion.button>
                    ))}
                  </motion.div>
                )}

                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg ${
                      m.from === 'ai'
                        ? 'bg-brand-primary/10 border border-brand-primary/20'
                        : 'bg-brand-primary/30 border border-brand-primary/50 ml-8'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{m.text}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Input */}
              <div className="flex gap-2">
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && send()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-subtle/30 focus:border-brand-primary/50 focus:outline-none focus:ring-1 focus:ring-brand-primary/30 text-sm transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={send}
                  disabled={!input.trim()}
                  className="px-4 py-3 bg-brand-primary text-brand-bg rounded-xl font-bold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center gap-2"
                >
                  <Send size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-30 p-4 rounded-full bg-brand-primary text-brand-bg shadow-2xl hover:shadow-brand-primary/50 transition-shadow"
      >
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {open ? <X size={24} /> : <MessageCircle size={24} />}
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full border-2 border-brand-primary opacity-20"
        />
      </motion.button>
    </>
  )
}
