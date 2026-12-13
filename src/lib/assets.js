const base = import.meta.env.BASE_URL

/** Resolve a file in public/ against the configured Vite base path. */
export function asset(path = '') {
  return `${base}${path.replace(/^\/+/, '')}`
}
