// Reads from Laravel for the treatment pages, menu and cards. Each answer is kept for
// 30 seconds, so many visitors at once cause one Laravel request, not one each.
// Admin edits therefore appear on the website within 30 seconds. Errors are not kept.
export const laravelGet = defineCachedFunction(
  (path, timeout = 8000) => {
    const base = process.env.TREATMENT_API_BASE || 'http://127.0.0.1:8000/api/v1'
    return $fetch(`${base}${path}`, { headers: { accept: 'application/json' }, timeout, retry: 0 })
  },
  { name: 'laravel', getKey: (path) => path.replace(/[^a-z0-9]/gi, '_'), maxAge: 30, swr: false }
)

// Always asks Laravel again: for appointment times, which must never be old.
export function laravelFresh(path, timeout = 5000) {
  const base = process.env.TREATMENT_API_BASE || 'http://127.0.0.1:8000/api/v1'
  return $fetch(`${base}${path}`, { headers: { accept: 'application/json' }, timeout, retry: 0 })
}
