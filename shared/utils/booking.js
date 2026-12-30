// Rules shared by the website and the sample API (the Laravel API repeats the same checks).

// Countries offered for the WhatsApp number: dialling code and short name (Laravel has the same codes)
export const DIAL_CODES = [
  ['971', 'AE'], ['966', 'SA'], ['974', 'QA'], ['965', 'KW'], ['973', 'BH'], ['968', 'OM'], ['962', 'JO'], ['961', 'LB'], ['91', 'IN'],
  ['92', 'PK'], ['63', 'PH'], ['20', 'EG'], ['44', 'GB'], ['31', 'NL'], ['49', 'DE'], ['33', 'FR'], ['7', 'RU'], ['1', 'US']
]
const codeOf = (e164) => DIAL_CODES.map((c) => c[0]).find((c) => e164.startsWith('+' + c))

// A number without a country code is a UAE one: 050 123 4567 -> +971501234567
export function toE164(v) {
  let n = String(v || '').replace(/[\s()-]/g, '')
  if (n.startsWith('00')) n = '+' + n.slice(2)
  else if (n.startsWith('0')) n = '+971' + n.slice(1)
  else if (n.startsWith('971')) n = '+' + n
  else if (!n.startsWith('+')) n = '+971' + n
  const code = codeOf(n)
  // Drop the local leading zero written after the country code
  return code ? n.replace('+' + code + '0', '+' + code) : n
}

// The chosen code plus what was typed. A number typed with its own + or 00 keeps that code.
export function joinPhone(code, number) {
  const n = String(number || '').trim()
  return /^(\+|00)/.test(n) ? toE164(n) : toE164('+' + code + n.replace(/\s/g, ''))
}

// +971501234567 -> { code: '971', number: '501234567' }
export function splitPhone(v) {
  const n = toE164(v)
  const code = codeOf(n) || '971'
  return { code, number: n.slice(code.length + 1) }
}

export function isValidMobile(v) {
  const n = toE164(v)
  const code = codeOf(n)
  if (!code || !/^\+\d+$/.test(n)) return false
  return code === '971' ? /^\+9715[024568]\d{7}$/.test(n) : /^\d{7,12}$/.test(n.slice(code.length + 1))
}

export function formatMobile(v) {
  const { code, number } = splitPhone(v)
  return code === '971' ? `+971 ${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}` : `+${code} ${number}`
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

// +971 50 ••• 4567
export function maskPhone(v) {
  if (!isValidMobile(v)) return v
  const { code, number } = splitPhone(v)
  return `+${code} ${code === '971' ? number.slice(0, 2) + ' ' : ''}••• ${number.slice(-4)}`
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
