import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, LockKeyhole, TerminalSquare, X } from 'lucide-react'
import { Dialog } from './Dialog'

const boot = ['Initializing system...', 'Loading interface modules...', 'Establishing secure connection...', 'Connection established.']
const technologies = [
  ['html5', 'HTML5'], ['css', 'CSS3'], ['javascript', 'JavaScript'],
  ['openjdk', 'Java'], ['python', 'Python'], ['react', 'React'],
  ['postgresql', 'PostgreSQL'], ['typescript', 'TypeScript'],
  ['springboot', 'Spring Boot'], ['nodedotjs', 'Node.js'],
] as const
const phases = ['Inicialização', 'Verificação', 'Acesso'] as const
const announcements = ['Inicializando o ambiente.', 'Verificando a sessão simulada.', 'Acesso concedido. Bem-vindo ao portfólio de Erick Hatano.']
const verifyAt = 2.04
const grantAt = 3.82
const releaseAt = 4.99
const duration = 5.55

export default function Intro({ close, unavailable }: {
  close: () => void; unavailable: () => void
}) {
  const stage = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    let disposed = false
    let revert: (() => void) | undefined
    let watchdog: number | undefined
    const loadTimeout = window.setTimeout(() => { disposed = true; unavailable() }, 1800)

    import('gsap').then(({ gsap }) => {
      const current = stage.current
      if (disposed || !current) return
      clearTimeout(loadTimeout)
      watchdog = window.setTimeout(unavailable, (duration + .65) * 1000)
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const offset = reduced ? 0 : 15

      const context = gsap.context(() => {
        const timeline = gsap.timeline({ onComplete: close, defaults: { ease: 'power2.out' } })
        function type(node: HTMLElement, value: string, duration: number, at: number) {
          const cursor = { length: 0 }
          timeline.to(cursor, {
            length: value.length, duration, ease: 'none',
            onUpdate: () => { node.textContent = value.slice(0, Math.round(cursor.length)) },
          }, at)
        }

        timeline.fromTo('.intro-content', { opacity: .55 }, { opacity: 1, duration: .28 }, 0)
        if (!reduced) {
          timeline.fromTo('.intro-monogram span', { opacity: 0, y: 42 }, {
            opacity: 1, y: 0, duration: .76, stagger: .085, ease: 'expo.out',
          }, .08)
            .fromTo('.intro-tracks', { opacity: .2, scale: .94 }, { opacity: 1, scale: 1, duration: .7 }, 0)
            .fromTo('.intro-orbit', { rotation: -64 }, { rotation: 36, duration: 2.08, ease: 'power2.inOut' }, 0)
            .to('.intro-orbit', { rotation: 147, duration: 1.68, ease: 'power2.inOut' }, 2.2)
            .to('.intro-orbit', { rotation: 180, duration: .63, ease: 'expo.out' }, 4.0)

          const chips = Array.from(current.querySelectorAll<HTMLElement>('.intro-tech-chip'))
          const radiusX = current.clientWidth * .42
          const radiusY = current.clientHeight * .37
          const vector = (index: number) => {
            const angle = (index / chips.length) * Math.PI * 2 - Math.PI / 2
            return { x: Math.cos(angle) * radiusX, y: Math.sin(angle) * radiusY }
          }
          chips.forEach((chip, index) => {
            const { x, y } = vector(index)
            timeline.fromTo(chip, { x: 0, y: 0, scale: .18, opacity: 0 }, {
              x, y, scale: 1, opacity: .76, duration: .85, ease: 'expo.out',
            }, .08 + index * .035)
              .to(chip, { x: x * .82, y: y * .82, duration: 2.7, ease: 'sine.inOut' }, 1.05)
              .to(chip, { x: x * .18, y: y * .18, scale: .58, opacity: .95, duration: .42, ease: 'power3.in' }, 4.02)
              .to(chip, { x: x * 2.45, y: y * 2.45, rotation: index % 2 ? 34 : -34, scale: 1.35, opacity: 0, duration: .67, ease: 'expo.out' }, 4.44)
          })
          timeline.fromTo('.intro-shockwave', { scale: .06, opacity: 0 }, {
            scale: 1, opacity: .72, duration: .22, ease: 'power2.out',
          }, 4.3).to('.intro-shockwave', { scale: 4, opacity: 0, duration: .6, ease: 'expo.out' }, 4.52)

          const stops = [0, verifyAt, grantAt, releaseAt]
          current.querySelectorAll('.intro-step-fill').forEach((fill, index) =>
            timeline.to(fill, { scaleX: 1, duration: stops[index + 1] - stops[index], ease: 'none' }, stops[index]),
          )
        }

        current.querySelectorAll<HTMLElement>('[data-boot]').forEach((line, index) =>
          type(line, boot[index], .28, .3 + index * .34),
        )

        timeline.to('.intro-boot', { autoAlpha: 0, y: -offset, duration: .2 }, 1.98)
          .call(() => setPhase(1), [], verifyAt)
          .fromTo('.intro-auth', { y: offset }, { autoAlpha: 1, y: 0, duration: .28 }, 2.09)

        type(current.querySelector<HTMLElement>('[data-user]')!, 'visitor', .32, 2.41)
        type(current.querySelector<HTMLElement>('[data-pass]')!, '••••••••••••', .38, 2.74)

        timeline.to('.intro-authenticating', { autoAlpha: 1, duration: .16 }, 3.13)
          .to('.intro-auth', { autoAlpha: 0, y: -offset, duration: .2 }, 3.75)
          .call(() => setPhase(2), [], grantAt)
          .fromTo('.intro-success', { y: offset }, { autoAlpha: 1, y: 0, duration: .28 }, 3.91)
          .fromTo('.intro-name', { opacity: 0, y: offset }, { opacity: 1, y: 0, duration: .42 }, 4.05)
          .to('.intro-content', { opacity: 0, duration: .25 }, releaseAt)

        if (reduced) {
          timeline.to('.intro-curtain', { opacity: 0, duration: .32 }, duration - .32)
        } else {
          timeline.to('.intro-curtain-top', { yPercent: -101, duration: .45, ease: 'power3.inOut' }, duration - .45)
            .to('.intro-curtain-bottom', { yPercent: 101, duration: .45, ease: 'power3.inOut' }, '<')
        }
      }, current)
      revert = () => context.revert()
    }).catch(() => { if (!disposed) unavailable() })

    return () => {
      disposed = true
      clearTimeout(loadTimeout)
      clearTimeout(watchdog)
      revert?.()
    }
  }, [close, unavailable])

  return <Dialog label="Introdução do portfólio" className="intro-dialog" onClose={close}>
    <p className="sr-only">Introdução do EH Systems. Use o botão Pular introdução ou pressione Escape para voltar ao portfólio.</p>
    <p className="sr-only" role="status">{announcements[phase]}</p>
    <div className="intro-canvas" ref={stage} data-phase={phase} aria-hidden="true">
      <div className="intro-curtain intro-curtain-top"/>
      <div className="intro-curtain intro-curtain-bottom"/>
      <div className="intro-tech-field" aria-hidden="true">
        <div className="intro-shockwave"/>
        {technologies.map(([icon, name]) => <div className="intro-tech-chip" key={icon}>
          <img src={'/media/icons/' + icon + '.svg'} alt="" width="34" height="34"/>
          <span>{name}</span>
        </div>)}
      </div>
      <div className="intro-content">
        <div className="intro-topline">
          <span className="intro-brand"><TerminalSquare size={18}/> EH SYSTEMS</span>
          <span className="intro-mode"><i/> Introdução do portfólio</span>
        </div>

        <div className="intro-scenes">
          <div className="intro-emblem">
            <div className="intro-tracks">
              <div className="intro-orbit"/>
              <div className="intro-track-center"/>
              <div className="intro-monogram"><span>E</span><span>H</span></div>
            </div>
          </div>

          <div className="intro-acts">
            <section className="intro-act intro-boot">
              <p className="intro-kicker">Developer Environment v2.0</p>
              <h2>Inicializando<br/> ambiente<span>.</span></h2>
              <ul className="intro-log">
                {boot.map(line => <li key={line}><span>›</span> <b data-boot/></li>)}
              </ul>
            </section>

            <section className="intro-act intro-auth">
              <p className="intro-kicker"><LockKeyhole size={14}/> Sessão simulada</p>
              <h2>Verificando<br/> acesso<span>.</span></h2>
              <dl className="intro-credentials">
                <div><dt>USERNAME</dt><dd data-user/></div>
                <div><dt>PASSWORD</dt><dd data-pass/></div>
              </dl>
              <strong className="intro-authenticating">[ AUTHENTICATING ]</strong>
            </section>

            <section className="intro-act intro-success">
              <p className="intro-kicker"><Check size={16}/> ACCESS GRANTED</p>
              <h2 className="intro-name">Erick Hatano<span>.</span></h2>
              <p className="intro-welcome">Bem-vindo ao meu portfólio.</p>
            </section>
          </div>
        </div>

        <ol className="intro-steps">
          {phases.map((label, index) =>
            <li key={label} data-current={index === phase} data-complete={index < phase}>
              <span className="intro-step-track"><i className="intro-step-fill"/></span>
              <span>{label}</span>
            </li>,
          )}
        </ol>
      </div>
    </div>
    <button className="intro-skip" type="button" onClick={close} autoFocus>
      Pular introdução <ArrowRight size={16} aria-hidden="true"/> <kbd aria-hidden="true">Esc</kbd>
    </button>
  </Dialog>
}

export function IntroPreview({ close }: { close: () => void }) {
  return <Dialog label="Introdução do portfólio" className="tool-dialog intro-preview" onClose={close}>
    <div className="tool-heading"><TerminalSquare size={19}/><h2>EH SYSTEMS</h2>
      <button className="icon-button" type="button" aria-label="Fechar introdução" onClick={close} autoFocus><X size={20}/></button>
    </div>
    <div className="intro-preview-content">
      <p>A animação não carregou. Aqui estão as etapas da abertura.</p>
      <ol>{phases.map((label, index) => <li key={label}><strong>{label}</strong><span>{announcements[index]}</span></li>)}</ol>
      <button className="button primary" type="button" onClick={close}>Voltar ao portfólio</button>
    </div>
  </Dialog>
}
