import { firms } from './firms'

export const profiles = firms.reduce((acc, firm) => {
  acc[firm.id] = {
    ...firm,
    story:
      "Founded with a belief that spaces should be edited rather than filled, our Bengaluru-based studio combines locally-sourced materials with warm human-centered layouts suited to Indian living.",
    timeline: [
      { year: firm.foundedYear, label: 'Founded' },
      { year: firm.foundedYear + 2, label: 'First project' },
      { year: firm.foundedYear + 5, label: 'Bengaluru expansion' },
      { year: firm.foundedYear + 8, label: 'Studio scaling' },
    ],
    services: ['Full Service Design', 'Consulting', 'Material Sourcing', 'Project Management'],
    beforeAfter: [
      { title: 'Home Transformation', type: 'Before/After' },
    ],
    videos: ['https://www.youtube.com/embed/dQw4w9WgXcQ'],
    faqs: [
      { q: 'What is the typical lead time?', a: 'Most projects are completed within 6–12 weeks depending on scope and materials availability.' },
      { q: 'Do you deliver across Bengaluru?', a: 'Yes — we handle installations across all Bengaluru localities including Electronic City, Whitefield, Indiranagar, and beyond.' },
      { q: 'What is your consultation fee?', a: 'Initial consultation is ₹2,000. Design-related fees vary from ₹5,000–₹15,000 depending on project scope.' },
    ],
    reviews: [
      { name: 'Rahul Sharma', text: 'Fantastic attention to detail. They understood our space perfectly.', rating: 5 },
      { name: 'Priya Nair', text: 'Professional team, fair pricing, and delivered on time. Highly recommended.', rating: 5 },
    ],
  }
  return acc
}, {} as Record<string, any>)

export function getProfile(id: string) {
  return profiles[id]
}
