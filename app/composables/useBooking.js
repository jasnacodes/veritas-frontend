// The booking in progress: doctor, treatment, date and time, plus the guest's details.
// Kept in this browser tab only (sessionStorage) so a refresh does not lose it.
// Personal details never go into the page address.
// An unfinished booking is discarded after 30 minutes without activity (shared devices).
const KEY = 'veritasBooking'
export const BOOKING_IDLE_MS = 30 * 60 * 1000

export function useBooking() {
  const booking = useState('booking', () => ({
    doctor: null,
    treatment: '',
    date: '',
    time: '',
    guest: null // { returning, name, phone, email }
  }))

  function read() {
    return JSON.parse(sessionStorage.getItem(KEY) || 'null')
  }

  function write(data) {
    sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data }))
  }

  function load() {
    if (import.meta.server) return
    try {
      const saved = read()
      if (!saved) return
      if (!(Date.now() - saved.at < BOOKING_IDLE_MS)) return clear()
      booking.value = { ...booking.value, ...saved.data }
      write(saved.data)
    } catch (e) { /* storage blocked: keep in memory only */ }
  }

  function save() {
    if (import.meta.server) return
    try { write(booking.value) } catch (e) { /* ignore */ }
  }

  // The guest is still there: restart the 30 minutes
  function touch() {
    if (import.meta.server) return
    try {
      const saved = read()
      if (saved) write(saved.data)
    } catch (e) { /* ignore */ }
  }

  function setAppointment({ doctor, treatment, date, time }) {
    booking.value = { ...booking.value, doctor, treatment, date, time }
    save()
  }

  function setGuest(guest) {
    booking.value = { ...booking.value, guest }
    save()
  }

  function clear() {
    booking.value = { doctor: null, treatment: '', date: '', time: '', guest: null }
    if (import.meta.client) {
      try { sessionStorage.removeItem(KEY) } catch (e) { /* ignore */ }
    }
  }

  const hasAppointment = computed(() => !!(booking.value.doctor && booking.value.treatment && booking.value.date && booking.value.time))

  return { booking, load, save, touch, setAppointment, setGuest, clear, hasAppointment }
}
