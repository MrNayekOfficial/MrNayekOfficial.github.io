export function jumpToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(el, { immediate: true, force: true, offset: -20 })
  } else {
    el.scrollIntoView({ behavior: 'auto', block: 'start' })
  }
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    jumpToId(id)
    return
  }
  window.dispatchEvent(new CustomEvent('neural:navigate', { detail: { id } }))
}
