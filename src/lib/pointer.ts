import { useEffect, type RefObject } from 'react'

const mouse = '(hover: hover) and (pointer: fine)'

// Measure the stable link boxes, never the icons that move inside them.
export function useDesktopPointer(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const nav = ref.current
    const desktop = nav?.closest<HTMLElement>('.desktop')
    if (!nav || !desktop) return
    const media = matchMedia(mouse)
    const links = Array.from(nav.querySelectorAll('a'))
    let boxes: DOMRect[] | undefined
    let frame = 0
    let x = 0
    let y = 0

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      boxes = undefined
      for (const link of links) link.style.removeProperty('--near')
    }
    function paint() {
      frame = 0
      boxes ??= links.map(link => link.getBoundingClientRect())
      boxes.forEach((box, index) => {
        const distance = Math.hypot(x - (box.left + box.width / 2), y - (box.top + box.height / 2))
        const style = links[index].style
        if (distance >= 95) style.removeProperty('--near')
        else style.setProperty('--near', (1 - distance / 95).toFixed(2))
      })
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || e.buttons) return
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const update = () => {
      reset()
      document.removeEventListener('pointermove', move)
      if (media.matches && desktop.dataset.motion === 'on' && !nav.hidden) {
        document.addEventListener('pointermove', move, { passive: true })
      }
    }
    const observer = new MutationObserver(update)
    observer.observe(desktop, { attributeFilter: ['data-motion'] })
    observer.observe(nav, { attributeFilter: ['hidden'] })
    media.addEventListener('change', update)
    window.addEventListener('resize', reset)
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    update()
    return () => {
      observer.disconnect()
      media.removeEventListener('change', update)
      window.removeEventListener('resize', reset)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
      document.removeEventListener('pointermove', move)
      reset()
    }
  }, [ref])
}

export function usePreviewPointer(ref: RefObject<HTMLAnchorElement | null>, enabled: boolean) {
  useEffect(() => {
    const link = ref.current
    if (!link || !enabled || !matchMedia(mouse).matches) return
    let box: DOMRect | undefined
    const reset = () => {
      box = undefined
      link.style.removeProperty('--tilt-x')
      link.style.removeProperty('--tilt-y')
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.buttons) return
      box ??= link.getBoundingClientRect()
      if (!box.width || !box.height) return
      const x = (e.clientX - box.left) / box.width - .5
      const y = (e.clientY - box.top) / box.height - .5
      link.style.setProperty('--tilt-x', (-y * 3).toFixed(2) + 'deg')
      link.style.setProperty('--tilt-y', (x * 3).toFixed(2) + 'deg')
    }
    link.addEventListener('pointermove', move, { passive: true })
    link.addEventListener('pointerleave', reset)
    link.addEventListener('pointercancel', reset)
    window.addEventListener('resize', reset)
    window.addEventListener('scroll', reset, true)
    return () => {
      link.removeEventListener('pointermove', move)
      link.removeEventListener('pointerleave', reset)
      link.removeEventListener('pointercancel', reset)
      window.removeEventListener('resize', reset)
      window.removeEventListener('scroll', reset, true)
      reset()
    }
  }, [ref, enabled])
}
