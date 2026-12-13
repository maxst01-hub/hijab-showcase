import { useEffect, useState, useCallback } from 'react'

/**
 * Minimal hash router.
 * Hash routing keeps the build deployable on GitHub Pages (or any static host)
 * without 404 rewrites or SPA fallback configuration.
 */

export function readRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [pathname, search = ''] = raw.split('?')
  return {
    pathname: pathname || '/',
    query: new URLSearchParams(search),
    raw,
  }
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onChange)
    if (!window.location.hash) window.location.replace('#/')
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function navigate(to, { keepScroll = false } = {}) {
  const target = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : `/${to}`}`
  if (window.location.hash === target) {
    if (!keepScroll) window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.location.hash = target
}

/** Scroll handling: page top on route change, element on in-page anchors. */
export function useScrollReset(pathname) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
}

export function scrollToId(id, offset = 96) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}

export function Link({ to, children, className, onClick, ...rest }) {
  const handle = useCallback(
    (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
      event.preventDefault()
      onClick?.()
      navigate(to)
    },
    [to, onClick],
  )

  return (
    <a href={to.startsWith('#') ? to : `#${to}`} className={className} onClick={handle} {...rest}>
      {children}
    </a>
  )
}

/** Matches "/collections/:slug" style patterns; returns params or null. */
export function match(pattern, pathname) {
  const p = pattern.split('/').filter(Boolean)
  const a = pathname.split('/').filter(Boolean)
  if (p.length !== a.length) return null
  const params = {}
  for (let i = 0; i < p.length; i += 1) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(a[i])
    else if (p[i] !== a[i]) return null
  }
  return params
}
