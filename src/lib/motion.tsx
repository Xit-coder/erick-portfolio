import { createContext, useContext, useEffect, type RefObject } from 'react'

/** The desktop combines the user's pause setting, OS preference and visibility. */
export const MotionContext = createContext(false)
export const useMotion = () => useContext(MotionContext)

const thresholds = Array.from({ length: 101 }, (_, i) => i / 100)
const targetSelector = '[data-reveal-image]'
const rootSelector = '[data-scroll-root], .window-content'

function clearReveal(target: HTMLElement) {
  target.removeAttribute('data-revealing')
  target.style.removeProperty('--eh-reveal')
}

// Read only the geometry already computed by the browser. When the image moves
// out through the top edge it stays fully readable, including very tall shots.
function reveal(entries: IntersectionObserverEntry[]) {
  for (const { target, boundingClientRect: bounds, rootBounds: root, isIntersecting } of entries) {
    if (!(target instanceof HTMLElement)) continue
    const range = root && Math.min(bounds.height * .8, root.height * .56)
    if (!root || !range || !isIntersecting || bounds.top <= root.bottom - range) {
      clearReveal(target)
      continue
    }
    const remaining = 1 - Math.max(0, root.bottom - bounds.top) / range
    target.toggleAttribute('data-revealing', true)
    target.style.setProperty('--eh-reveal', remaining.toFixed(3))
  }
}

/** Mark an image or its frame with data-reveal-image. No JS, no clipping. */
export function useReveal<T extends HTMLElement>(ref: RefObject<T | null>, enabled = true) {
  const motion = useMotion()
  useEffect(() => {
    const scope = ref.current
    if (!scope || !motion || !enabled || typeof IntersectionObserver === 'undefined') return

    // One observer per scrolling surface, even when a gallery has many shots.
    const observers = new Map<Element | null, IntersectionObserver>()
    const tracked = new Map<HTMLElement, IntersectionObserver>()
    function sync() {
      if (!scope) return
      const next = new Set(scope.querySelectorAll<HTMLElement>(targetSelector))
      for (const [image, observer] of tracked) {
        if (next.has(image) && observer.root === image.closest(rootSelector)) continue
        observer.unobserve(image)
        tracked.delete(image)
        clearReveal(image)
      }
      for (const image of next) {
        if (tracked.has(image)) continue
        const root = image.closest(rootSelector)
        let observer = observers.get(root)
        if (!observer) {
          observer = new IntersectionObserver(reveal, { root, threshold: thresholds })
          observers.set(root, observer)
        }
        observer.observe(image)
        tracked.set(image, observer)
      }
      for (const [root, observer] of observers) {
        if (root && !root.isConnected) {
          observer.disconnect()
          observers.delete(root)
        }
      }
    }

    sync()
    const changes = new MutationObserver(sync)
    changes.observe(scope, { childList: true, subtree: true, attributeFilter: ['data-reveal-image', 'data-scroll-root'] })
    return () => {
      changes.disconnect()
      observers.forEach(observer => {
        observer.disconnect()
        observer.takeRecords()
      })
      tracked.forEach((_, image) => clearReveal(image))
    }
  }, [ref, motion, enabled])
}
