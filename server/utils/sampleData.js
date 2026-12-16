// Sample API helpers. Delete the /server/api folder once the Laravel API is live
// and set NUXT_PUBLIC_API_BASE to it.
import { doctors } from '#shared/data/doctors'

export function findDoctor(slug) {
  return doctors.find((d) => d.id === slug) || null
}

export function listDoctors() {
  return [...doctors].sort((a, b) => a.order - b.order)
}

const ALL_SLOTS = ['09:30', '11:00', '12:30', '14:30', '16:00', '17:30', '19:00']

// Same demo pattern as the prototype; Laravel's SlotService replaces this.
export function sampleSlots(slug, date) {
  const doctorIndex = listDoctors().findIndex((d) => d.id === slug)
  const seed = date.split('').reduce((a, c) => a + c.charCodeAt(0), 0) + doctorIndex
  const today = dubaiToday()
  const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
  const [nh, nm] = now.split(':').map(Number)
  const nowMins = nh * 60 + nm
  return ALL_SLOTS.map((time, idx) => {
    const [hh, mm] = time.split(':').map(Number)
    const passed = date === today && hh * 60 + mm <= nowMins
    const reserved = !passed && (seed + idx) % 4 === 0
    return { time, available: !passed && !reserved, status: passed ? 'passed' : reserved ? 'reserved' : 'free' }
  })
}
