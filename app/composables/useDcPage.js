import { ref, onMounted, onBeforeUnmount, onUpdated } from 'vue'
import { useHead } from '#imports'

const isRtl = (l) => l === 'ar'

// The 9 treatments, named as in the header menu. Later these come from the Laravel API.
const TREATMENTS = {
  en: ['Dental Implants', 'Full Mouth Dental Implants', 'Same-Day Dental Implants', 'Porcelain Veneers', 'Teeth Whitening', 'Clear Aligners', 'Botox', 'Dermal Fillers', 'Skin Boosters'],
  ar: ['زراعة الأسنان', 'زراعة الأسنان للفم بالكامل', 'زراعة الأسنان في نفس اليوم', 'قشور البورسلين', 'تبييض الأسنان', 'التقويم الشفاف', 'البوتوكس', 'الفيلر', 'معززات البشرة']
}

// Path of the same page in the other language: /doctors <-> /ar/doctors
function swapLocalePath(path, to) {
  const bare = path.replace(/^\/ar(?=\/|$)/, '') || '/'
  if (to === 'ar') return bare === '/' ? '/ar/' : '/ar' + bare
  return bare
}

const norm = (p) => (p.replace(/\/+$/, '') || '/')

/**
 * Runs a page logic class (state + renderVals + lifecycle) inside a Vue component.
 * Every key renderVals() returns becomes available to the template.
 */
export function useDcPage(Logic, page) {
  const comp = new Logic()
  comp.props = Object.assign({}, page.defaults, { language: page.locale })

  const tick = ref(0)
  comp.__bump = () => { tick.value++ }

  let cache = null
  let cacheTick = -1
  const vals = () => {
    const t = tick.value
    if (t !== cacheTick || !cache) { cache = comp.renderVals(); cacheTick = t }
    return cache
  }

  const scope = {}
  Object.keys(comp.renderVals()).forEach((k) => {
    Object.defineProperty(scope, k, { enumerable: true, get: () => vals()[k] })
  })

  const currentLang = () => (comp.state && comp.state.lang) || page.locale

  // Options for every "Choose a treatment" dropdown (header booking panel, home and
  // call-back forms, treatment pages), in the visitor's current language.
  // The forms add their own "Not sure yet" option after these.
  Object.defineProperty(scope, 'treatOpts', { enumerable: true, get: () => { void tick.value; return TREATMENTS[currentLang()] || TREATMENTS.en } })
  Object.defineProperty(scope, 'treatNotSure', { enumerable: true, get: () => { void tick.value; return currentLang() === 'ar' ? 'لست متأكدًا بعد' : 'Not sure yet' } })

  // Head: title, description, fonts, page stylesheet, <html lang/dir>
  const loc = page.locale
  let meta = null
  try {
    const d = comp.dict()
    meta = (d[loc] && d[loc].meta) || (d.site && d.site[loc] && d.site[loc].meta) || null
  } catch (e) { meta = null }
  useHead({
    title: (meta && meta.title) || page.title,
    htmlAttrs: { lang: loc, dir: isRtl(loc) ? 'rtl' : 'ltr' },
    meta: [
      ...page.metas.filter((m) => !(m.name === 'description' && meta && meta.description)),
      ...(meta && meta.description ? [{ name: 'description', content: meta.description }] : [])
    ],
    link: [
      ...page.links,
      { rel: 'stylesheet', href: page.css },
      // Shared button style; must come after the page stylesheet so it wins
      { rel: 'stylesheet', href: '/css/buttons.css' },
      // Shared header tweaks (treatment dropdown)
      { rel: 'stylesheet', href: '/css/header.css' },
      { rel: 'alternate', hreflang: 'en', href: swapLocalePath(page.route, 'en') },
      { rel: 'alternate', hreflang: 'ar', href: swapLocalePath(page.route, 'ar') }
    ]
  })

  // When the visitor switches language in the page, keep the address and <html> in step.
  const baseSetState = comp.setState.bind(comp)
  comp.setState = (next) => {
    const before = currentLang()
    baseSetState(next)
    const after = currentLang()
    if (after !== before && typeof window !== 'undefined') {
      const path = swapLocalePath(window.location.pathname, after)
      window.history.replaceState(window.history.state, '', path + window.location.search + window.location.hash)
      document.documentElement.lang = after
      document.documentElement.dir = isRtl(after) ? 'rtl' : 'ltr'
      try {
        const d = comp.dict()
        const m = (d[after] && d[after].meta) || (d.site && d.site[after] && d.site[after].meta)
        if (m && m.title) document.title = m.title
      } catch (e) { /* no title for this page */ }
    }
  }

  // Links between pages stay in the visitor's language; links to this page become plain #anchors.
  const onLinkClick = (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null
    if (!a) return
    const href = a.getAttribute('href') || ''
    if (!href.startsWith('/') || href.startsWith('/assets') || href.startsWith('//')) return
    const [p, hash] = href.split('#')
    const target = swapLocalePath(p || '/', currentLang())
    if (hash !== undefined && norm(target) === norm(window.location.pathname)) {
      a.setAttribute('href', '#' + hash)
      return
    }
    a.setAttribute('href', target + (hash !== undefined ? '#' + hash : ''))
  }

  // Vue re-renders hrefs from the template (always the English path), so after every render
  // put the visitor's language back on every internal page link.
  const localizeLinks = () => {
    const lang = currentLang()
    document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const href = a.getAttribute('href') || ''
      if (href.startsWith('//') || href.startsWith('/assets')) return
      const [p, hash] = href.split('#')
      const next = swapLocalePath(p || '/', lang) + (hash !== undefined ? '#' + hash : '')
      if (next !== href) a.setAttribute('href', next)
    })
  }

  // The treatment dropdown must start past the logo's hanging circle (on the logo side) and end
  // at the Book a consultation button (far side). Works for both directions.
  const placeMega = () => {
    const root = document.documentElement
    const lg = document.querySelector('.header__logo')
    const cta = document.querySelector('.hdr-cta')
    if (!lg || !cta || window.innerWidth < 761) {
      root.style.removeProperty('--mega-start')
      root.style.removeProperty('--mega-end')
      return
    }
    const vw = root.clientWidth
    const rtl = root.dir === 'rtl'
    const l = lg.getBoundingClientRect()
    const c = cta.getBoundingClientRect()
    root.style.setProperty('--mega-start', Math.round((rtl ? vw - l.left : l.right) + 16) + 'px')
    root.style.setProperty('--mega-end', Math.round(rtl ? c.left : vw - c.right) + 'px')
  }

  onMounted(() => {
    for (const ev of ['click', 'auxclick', 'contextmenu']) document.addEventListener(ev, onLinkClick, true)
    if (comp.componentDidMount) comp.componentDidMount()
    localizeLinks()
    requestAnimationFrame(localizeLinks)
    placeMega()
    requestAnimationFrame(placeMega)
    window.addEventListener('resize', placeMega)
  })
  onUpdated(() => { if (comp.componentDidUpdate) comp.componentDidUpdate(); localizeLinks(); placeMega() })
  onBeforeUnmount(() => {
    for (const ev of ['click', 'auxclick', 'contextmenu']) document.removeEventListener(ev, onLinkClick, true)
    window.removeEventListener('resize', placeMega)
    if (comp.componentWillUnmount) comp.componentWillUnmount()
  })

  return scope
}
