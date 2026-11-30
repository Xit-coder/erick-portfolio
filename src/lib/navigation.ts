import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from './browser'

export function usePageMotion(intro: boolean) {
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
        anchor.scrollIntoView({ block: 'start', behavior: previous && !prefersReducedMotion() ? 'smooth' : 'instant' })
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

  useEffect(() => {
    if (intro || typeof IntersectionObserver !== 'function') return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      let delay = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (motion.matches || entry.boundingClientRect.top < innerHeight * .3) continue
        const animation = entry.target.animate(
          [{ opacity: .76, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 420, delay, easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'backwards' },
        )
        animations.add(animation)
        animation.onfinish = () => { animations.delete(animation) }
        delay = Math.min(delay + 40, 120)
      }
    }, { threshold: .12 })
    const cancel = () => {
      animations.forEach(animation => animation.cancel())
      animations.clear()
    }
    const motionChanged = () => { if (motion.matches) cancel() }
    motion.addEventListener('change', motionChanged)
    document.querySelectorAll('[data-reveal]').forEach(target => observer.observe(target))
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', motionChanged)
      cancel()
    }
  }, [pathname, intro])
}
