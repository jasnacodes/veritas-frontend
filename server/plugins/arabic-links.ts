// On Arabic pages (/ar/...), write every internal link as /ar/... in the server-rendered HTML,
// so a link opens the Arabic page even before the browser runs any script
// (new tab, middle-click, copied link, slow connection).
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html, { event }) => {
    const path = (event.path || event.node?.req?.url || '').split('?')[0]
    if (!/^\/ar(\/|$)/.test(path)) return

    // internal links only; skip files and links that already carry /ar
    const SKIP = /^\/(ar(\/|#|\?|$)|assets\/|css\/|_nuxt\/|fonts\/|images\/|favicon|\/)/
    const rewrite = (s: string) =>
      s.replace(/(<a\b[^>]*?\shref=")(\/[^"]*)(")/g, (m, a, href, z) => {
        if (SKIP.test(href)) return m
        return a + '/ar' + (href === '/' ? '/' : href) + z
      })

    html.body = html.body.map(rewrite)
    html.bodyPrepend = html.bodyPrepend.map(rewrite)
    html.bodyAppend = html.bodyAppend.map(rewrite)
  })
})
