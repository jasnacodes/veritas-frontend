// Clears a booking page left idle for 30 minutes, including what is typed on screen.
// The full page load drops everything held in memory.
export function useBookingExpiry(exitPath, isFinished = () => false) {
  const { clear, touch } = useBooking()
  const events = ['pointerdown', 'keydown', 'input', 'scroll']
  let lastActive = 0
  let timer = null

  function expired() {
    if (isFinished() || Date.now() - lastActive < BOOKING_IDLE_MS) return false
    clear()
    window.location.replace(exitPath)
    return true
  }

  // Check first: the first tap after the device slept must not restart the clock
  function onActivity() {
    if (expired()) return
    const now = Date.now()
    if (now - lastActive < 5000) return
    lastActive = now
    touch()
  }

  onMounted(() => {
    lastActive = Date.now()
    events.forEach((e) => window.addEventListener(e, onActivity, { capture: true, passive: true }))
    document.addEventListener('visibilitychange', expired)
    window.addEventListener('pageshow', expired)
    timer = setInterval(expired, 15000)
  })

  onBeforeUnmount(() => {
    events.forEach((e) => window.removeEventListener(e, onActivity, { capture: true }))
    document.removeEventListener('visibilitychange', expired)
    window.removeEventListener('pageshow', expired)
    clearInterval(timer)
  })
}
