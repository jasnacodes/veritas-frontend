// Rules shared by the website and the sample API (the Laravel API repeats the same checks).

// UAE mobile: 05X XXX XXXX, with or without +971 / 00971 / 971
export function uaeDigits(v) {
  let d = String(v || '').replace(/[\s()-]/g, '')
  if (d.startsWith('+971')) d = '0' + d.slice(4)
  else if (d.startsWith('00971')) d = '0' + d.slice(5)
  else if (d.startsWith('971')) d = '0' + d.slice(3)
  else if (/^5\d{8}$/.test(d)) d = '0' + d
  return d
}

export function isUaeMobile(v) {
  const d = uaeDigits(v)
  return /^05[024568]\d{7}$/.test(d)
}

export function formatUaeMobile(v) {
  const d = uaeDigits(v)
  return '+971 ' + d.slice(1, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6)
}

// Optional: many people have only initials ("P", "P K") or no last name
export function isValidLastName(v) {
  const s = String(v || '').trim()
  return !s || /^[A-Za-zÀ-ɏ؀-ۿ][A-Za-zÀ-ɏ؀-ۿ .'-]{0,59}$/.test(s)
}

export function isValidName(v) {
  const s = String(v || '').trim()
  return /^[A-Za-zÀ-ɏ؀-ۿ][A-Za-zÀ-ɏ؀-ۿ .'-]{1,59}$/.test(s) && /[A-Za-zÀ-ɏ؀-ۿ]{2}/.test(s)
}

export function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(String(v || '').trim())
}

export function maskEmail(email) {
  const [user, domain] = String(email || '').split('@')
  if (!domain) return email
  return (user.length > 2 ? user.slice(0, 2) + '•'.repeat(Math.min(user.length - 2, 6)) : user) + '@' + domain
}

// "Tuesday 15 December"
export function formatLongDate(isoDate, locale = 'en-GB') {
  if (!isoDate) return '—'
  return new Date(isoDate + 'T00:00:00').toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })
}

// Today's date in Dubai as YYYY-MM-DD
export function dubaiToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai' }).format(new Date())
}
