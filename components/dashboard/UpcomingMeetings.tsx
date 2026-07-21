'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, User, Video } from 'lucide-react'

export default function UpcomingMeetings() {
  const meetings = [
    {
      id: 1,
      title: 'Design Review Meeting',
      designer: 'Priya Nair, Studio Marrow',
      date: 'Tomorrow',
      time: '3:00 PM - 4:00 PM',
      location: 'Online',
      type: 'video',
    },
    {
      id: 2,
      title: 'Site Walk-through',
      designer: 'Rahul Sharma, Casa Nine',
      date: 'Aug 10',
      time: '10:00 AM - 11:00 AM',
      location: 'Indiranagar, Bengaluru',
      type: 'site',
    },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="p-6 rounded-2xl border border-subtle bg-brand-bg/30"
    >
      <h3 className="text-2xl font-black mb-6">Upcoming Meetings</h3>

      <motion.div className="space-y-4">
        {meetings.map((meeting, idx) => (
          <motion.div
            key={meeting.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            whileHover={{ scale: 1.02 }}
            className="p-5 rounded-xl border border-subtle/30 bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <h4 className="font-bold text-lg">{meeting.title}</h4>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="p-2 rounded-lg bg-brand-primary/20"
              >
                {meeting.type === 'video' ? (
                  <Video size={18} className="text-brand-primary" />
                ) : (
                  <MapPin size={18} className="text-brand-primary" />
                )}
              </motion.div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-3 text-sm">
                <User size={16} className="text-brand-secondary" />
                <span className="text-brand-secondary">{meeting.designer}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar size={16} className="text-brand-secondary" />
                <span className="text-brand-secondary">
                  {meeting.date} at {meeting.time}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-brand-secondary" />
                <span className="text-brand-secondary">{meeting.location}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-4 py-2 bg-brand-primary text-brand-bg font-bold rounded-lg hover:opacity-90 transition-opacity text-sm"
            >
              {meeting.type === 'video' ? 'Join Meeting' : 'Add to Calendar'}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}
