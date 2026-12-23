import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export function usePageNavigation() {
  const { pathname, hash, key } = useLocation()
  const lastPage = useRef('')
  useEffect(() => {
    const previous = lastPage.current
    lastPage.current = pathname
    if (pathname === previous && !hash) return
    const frame = requestAnimationFrame(() => {
      let id: string
      try { id = decodeURIComponent(hash.slice(1)) } catch { id = '' }
      const anchor = id ? document.getElementById(id) : null
      if (anchor) {
        const disclosure = anchor.matches('.profile-note') ? anchor.querySelector(':scope > details') : anchor.closest('details')
        if (disclosure instanceof HTMLDetailsElement && !disclosure.open) {
          disclosure.open = true
        }
        // Desktop resets the window when an app opens. Only scroll for subtargets.
        if (!anchor.matches('section, main')) {
          const smooth = previous && anchor.closest('.desktop')?.getAttribute('data-motion') === 'on'
          anchor.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'instant' })
        }
        if (previous) {
          anchor.tabIndex = -1
          anchor.focus({ preventScroll: true })
        }
      } else if (pathname !== previous) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        if (previous) {
          const main = document.getElementById('conteudo')
          if (main) { main.tabIndex = -1; main.focus({ preventScroll: true }) }
        }
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])
}
