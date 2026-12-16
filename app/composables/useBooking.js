// The booking in progress: doctor, treatment, date and time, plus the guest's details.
// Kept in this browser tab only (sessionStorage) so a refresh does not lose it.
// Personal details never go into the page address.
const KEY = 'veritasBooking'

export function useBooking() {
  const booking = useState('booking', () => ({
    doctor: null,
    treatment: '',
    date: '',
    time: '',
    guest: null // { returning, name, phone, email }
  }))

  function load() {
    if (import.meta.server) return
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) || 'null')
      if (saved) booking.value = { ...booking.value, ...saved }
    } catch (e) { /* storage blocked: keep in memory only */ }
  }

  function save() {
    if (import.meta.server) return
    try { sessionStorage.setItem(KEY, JSON.stringify(booking.value)) } catch (e) { /* ignore */ }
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

  return { booking, load, save, setAppointment, setGuest, clear, hasAppointment }
}
