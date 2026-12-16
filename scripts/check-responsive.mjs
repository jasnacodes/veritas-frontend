// Responsive checkpoint test.
// Opens every page at every checkpoint size in headless Chrome and reports
// horizontal overflow and elements that stick out of the screen.
//
// Usage (dev server must be running):
//   node scripts/check-responsive.mjs                 all pages, all sizes
//   node scripts/check-responsive.mjs /doctors        one page
//   node scripts/check-responsive.mjs / 390           one page, one width
// Env: BASE_URL (default http://localhost:3000), CHROME_PATH
import { spawn } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

export const CHECKPOINTS = [
  { name: 'Phone small', w: 360, h: 740 },
  { name: 'Phone', w: 390, h: 844 },
  { name: 'Phone large', w: 430, h: 932 },
  { name: 'Tablet portrait', w: 768, h: 1024 },
  { name: 'Tablet landscape', w: 1024, h: 768 },
  { name: 'Laptop small', w: 1280, h: 800 },
  { name: 'Laptop', w: 1366, h: 768 },
  { name: 'Laptop / desktop', w: 1440, h: 900 },
  { name: 'Desktop', w: 1920, h: 1080 },
]

const PAGES = [
  '/', '/journey', '/doctors', '/interiors',
  '/advanced-implantology', '/dental-implants', '/aesthetic-dentistry',
  '/porcelain-veneers', '/medical-aesthetics', '/botox',
  '/book',
]

const BASE = process.env.BASE_URL || 'http://localhost:3000'
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9444
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const [pageArg, widthArg] = process.argv.slice(2)
const pages = pageArg ? [pageArg] : PAGES
const sizes = widthArg ? CHECKPOINTS.filter((c) => c.w === +widthArg) : CHECKPOINTS

const profile = mkdtempSync(join(tmpdir(), 'resp-'))
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' })

async function connect() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()
      const t = list.find((x) => x.type === 'page')
      if (t) return t.webSocketDebuggerUrl
    } catch {}
    await sleep(250)
  }
  throw new Error('Chrome did not start')
}

// Runs inside the page: finds overflow and the elements causing it.
const MEASURE = `(() => {
  const vw = document.documentElement.clientWidth
  const doc = document.documentElement.scrollWidth
  const out = []
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) continue
    if (r.right > vw + 1 || r.left < -1) {
      // ignore anything inside a scroll container or a clipped / offscreen drawer
      let p = el.parentElement, skip = false
      while (p && p !== document.body) {
        const s = getComputedStyle(p)
        if (/(auto|scroll|hidden|clip)/.test(s.overflowX) || s.position === 'fixed') { skip = true; break }
        p = p.parentElement
      }
      if (skip || getComputedStyle(el).position === 'fixed') continue
      out.push((el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]).slice(0, 50) + ' ' + Math.round(r.left) + '→' + Math.round(r.right))
      if (out.length >= 4) break
    }
  }
  return JSON.stringify({ vw, doc, out })
})()`

const ws = new WebSocket(await connect())
let id = 0
const pending = {}
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending[m.id]) pending[m.id](m.result)
}
await new Promise((r) => (ws.onopen = r))
const send = (method, params = {}) => new Promise((r) => {
  const i = ++id
  pending[i] = r
  ws.send(JSON.stringify({ id: i, method, params }))
})

let bad = 0
for (const path of pages) {
  const row = []
  for (const s of sizes) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: s.w, height: s.h, deviceScaleFactor: 1, mobile: s.w < 700,
    })
    await send('Page.navigate', { url: BASE + path })
    await sleep(3500)
    const r = await send('Runtime.evaluate', { expression: MEASURE, returnByValue: true })
    const res = JSON.parse(r.result.value)
    const over = res.doc - res.vw
    const ok = over <= 1 && res.out.length === 0
    if (!ok) bad++
    row.push(`${s.w}${ok ? ' ok' : ' FAIL(+' + over + ') ' + res.out.join(' | ')}`)
  }
  console.log(path.padEnd(24), row.join('   '))
}
console.log(bad ? `\n${bad} checkpoint(s) overflow` : '\nAll checkpoints clean')
ws.close()
chrome.kill()
process.exit(bad ? 1 : 0)
