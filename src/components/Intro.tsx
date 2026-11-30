import { useEffect, useRef } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { Dialog } from './Dialog'

const technologies = [
  ['html5', 'HTML5'], ['css3', 'CSS3'], ['javascript', 'JavaScript'],
  ['typescript', 'TypeScript'], ['java', 'Java'], ['springboot', 'Spring Boot'],
  ['python', 'Python'], ['react', 'React'], ['nodedotjs', 'Node.js'],
  ['postgresql', 'PostgreSQL'], ['github', 'GitHub'], ['cloudflare', 'Cloudflare'],
] as const

const fragments = [
  'export function App()', '<main id="conteudo">', 'SELECT project FROM workspace;',
  'await import("gsap")', 'interface Project {', '@media (prefers-reduced-motion)',
  'git switch -c feature', 'return <Portfolio />',
]
const sparks = Array.from({ length: 24 }, (_, index) => index)

export default function Intro({ close, unavailable }: { close: () => void; unavailable: () => void }) {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const current = stage.current
    if (!current) return
    let disposed = false
    let revert: (() => void) | undefined
    let timeout = window.setTimeout(unavailable, 1800)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = () => { if (motion.matches) close() }
    motion.addEventListener('change', onMotionChange)

    void import('gsap').then(({ gsap }) => {
      if (disposed) return
      if (motion.matches) { close(); return }
      clearTimeout(timeout)
      timeout = window.setTimeout(unavailable, 6200)
      const { clientWidth: width, clientHeight: height } = current
      const radiusX = Math.min(width * .39, 560)
      const radiusY = Math.min(height * .31, 340)
      const title = current.querySelector<HTMLElement>('.intro-name')!
      const heading = document.getElementById('hero-title')
      let handoff = { x: 0, y: 0, scale: 1 }
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ onComplete: close, defaults: { ease: 'power2.out' } })
        const revealScene = (scene: string, start: number, end: number) => {
          timeline.to('[data-scene="' + scene + '"]', { autoAlpha: 1, duration: .16 }, start)
            .to('[data-scene="' + scene + '"]', { autoAlpha: 0, duration: .14 }, end)
        }

        revealScene('origin', .08, 1.15)
        revealScene('convergence', 1.31, 2.97)
        revealScene('burst', 3.12, 3.9)
        revealScene('reveal', 4.04, 5.03)

        timeline.fromTo('.intro-halo', { scale: .42, opacity: .12 }, { scale: 1, opacity: .72, duration: 1.7 }, 0)
          .fromTo('.intro-fragment', { opacity: 0, y: 14 }, { opacity: .62, y: 0, duration: .48, stagger: .055 }, .12)
          .to('.intro-fragment', { opacity: .26, y: -8, duration: 1.15, stagger: .025 }, 1.25)
          .to('.intro-fragment', { opacity: 0, scale: .76, duration: .54, stagger: .016 }, 2.53)
          .to('.intro-progress span', { scaleX: 1, duration: 5.35, ease: 'none' }, 0)
          .fromTo('.intro-mark', { opacity: 0, scale: .88 }, { opacity: 1, scale: 1, duration: .75 }, .53)
          .to('.intro-mark', { opacity: 0, scale: .32, duration: .47, ease: 'power3.in' }, 2.64)

        current.querySelectorAll('.intro-tech-chip').forEach((chip, index, icons) => {
          const angle = index * Math.PI * 2 / icons.length - .17
          const x = Math.cos(angle) * radiusX
          const y = Math.sin(angle) * radiusY
          const depth = [.92, .72, 1.07][index % 3]
          timeline.fromTo(chip, { x: x * 1.34 + y * .19, y: y * 1.24, scale: depth * .68, opacity: 0 }, {
            x, y, scale: depth, opacity: .88, duration: .66, ease: 'power3.out',
          }, .73 + index * .043)
            .to(chip, { x: x * .7 - y * .18, y: y * .72 + x * .09, duration: .98, ease: 'sine.inOut' }, 1.61)
            .to(chip, { x: x * .06, y: y * .06, scale: .25, opacity: 1, duration: .58, ease: 'power3.in' }, 2.57)
            .to(chip, { x: x * 1.56, y: y * 1.65, rotation: index % 2 ? 28 : -28,
              scale: depth * 1.12, opacity: 0, duration: .7, ease: 'expo.out' }, 3.16 + (index % 3) * .034)
        })

        current.querySelectorAll('.intro-streak').forEach((streak, index) => {
          const angle = index * 15.2 + 5
          const radians = angle * Math.PI / 180
          const distance = Math.min(width, height) * (.24 + (index % 5) * .062)
          timeline.fromTo(streak, { x: 0, y: 0, rotation: angle, opacity: 0, scaleX: .25 }, {
            x: Math.cos(radians) * distance * .64, y: Math.sin(radians) * distance * .64,
            scaleX: 1 + (index % 3) * .36, opacity: .82, duration: .23,
          }, 3.14 + (index % 4) * .023)
            .to(streak, { x: Math.cos(radians) * distance, y: Math.sin(radians) * distance,
              opacity: 0, scaleX: .18, duration: .48 }, 3.37 + (index % 4) * .023)
        })

        timeline.fromTo('.intro-wave', { scale: .12, opacity: 0 }, { scale: .5, opacity: .81, duration: .2 }, 3.08)
          .to('.intro-wave', { scale: 3.7, opacity: 0, duration: .75, ease: 'expo.out' }, 3.28)
          .to('.intro-halo', { opacity: .95, scale: 1.32, duration: .24 }, 3.1)
          .to('.intro-halo', { opacity: .22, scale: 1.13, duration: .84 }, 3.34)
          .fromTo('.intro-name span', { yPercent: 105, opacity: 0 }, {
            yPercent: 0, opacity: 1, duration: .66, stagger: .085, ease: 'power4.out',
          }, 3.57)
          .call(() => {
            const destination = heading?.getBoundingClientRect()
            if (!heading || !destination || destination.top < 0 || destination.bottom > innerHeight) return
            const range = document.createRange()
            range.selectNodeContents(heading)
            const target = range.getBoundingClientRect()
            const mark = title.getBoundingClientRect()
            const scale = parseFloat(getComputedStyle(heading).fontSize) / parseFloat(getComputedStyle(title).fontSize)
            if (target.height > destination.height * 1.44 || target.width < 20) return
            handoff = {
              x: target.x + target.width / 2 - (mark.x + mark.width / 2),
              y: destination.y + destination.height / 2 - (mark.y + mark.height / 2),
              scale,
            }
          }, [], 4.31)
          .to(title, { x: () => handoff.x, y: () => handoff.y, scale: () => handoff.scale,
            duration: .66, ease: 'power3.inOut' }, 4.32)
          .set(current, { attr: { 'data-release': '' } }, 4.84)
          .to(current, { opacity: 0, duration: .54, ease: 'sine.inOut' }, 4.85)
      }, current)
      revert = () => context.revert()
    }).catch(() => { if (!disposed) unavailable() })

    return () => {
      disposed = true
      clearTimeout(timeout)
      motion.removeEventListener('change', onMotionChange)
      revert?.()
    }
  }, [close, unavailable])

  return <Dialog label="Introdução do portfólio" className="intro-dialog" onClose={close}>
    <p className="sr-only">Abertura visual do portfólio de Erick Hatano. Pressione Escape para pular.</p>
    <div className="intro-canvas" ref={stage} aria-hidden="true">
      <div className="intro-halo"/>
      <div className="intro-fragments">
        {fragments.map(fragment => <code className="intro-fragment" key={fragment}>{fragment}</code>)}
      </div>
      <div className="intro-mark">EH</div>
      {technologies.map(([icon, name]) => <div className="intro-tech-chip" key={icon}>
        <img src={'/media/icons/' + icon + '.svg'} alt="" width="40" height="40"/>
        <span>{name}</span>
      </div>)}
      <div className="intro-wave"/>
      {sparks.map(spark => <i className="intro-streak" key={spark}/>)}
      <p className="intro-name"><span>Erick</span> <span>Hatano</span></p>
      <div className="intro-meter">
        <div className="intro-stage">
          <span data-scene="origin">01 / Origem</span>
          <span data-scene="convergence">02 / Convergência</span>
          <span data-scene="burst">03 / Expansão</span>
          <span data-scene="reveal">04 / Revelação</span>
        </div>
        <div className="intro-progress"><span/></div>
      </div>
    </div>
    <button className="intro-skip" type="button" onClick={close} autoFocus>
      Pular introdução <ArrowRight size={16} aria-hidden="true"/>
    </button>
  </Dialog>
}

export function IntroPreview({ close, failed }: { close: () => void; failed: boolean }) {
  return <Dialog label="Introdução do portfólio" className="tool-dialog intro-preview" onClose={close}>
    <div className="tool-heading">
      <span className="monogram" aria-hidden="true">EH</span>
      <h2>Erick Hatano</h2>
      <button className="icon-button" type="button" aria-label="Fechar introdução" onClick={close} autoFocus><X size={20}/></button>
    </div>
    <p>{failed ? 'A animação não carregou.' : 'Abertura em modo de movimento reduzido.'}</p>
    <button className="button primary" type="button" onClick={close}>Voltar ao portfólio <ArrowRight size={17}/></button>
  </Dialog>
}
