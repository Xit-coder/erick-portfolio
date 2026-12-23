import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Minus, Moon, Pause, Play, RotateCcw, Search, Settings2, Square, Sun, X, Copy } from 'lucide-react'
import { sections } from '../data/site'
import { projects, projectPath } from '../data/projects'
import { MotionContext } from '../lib/motion'
import { useDesktopPointer } from '../lib/pointer'
import { NightScene } from './NightScene'
import { PixelIcon } from './PixelIcon'

const apps = sections.map(([id, label]) => ({ id, label }))
const compactLabels: Record<string, string> = {
  sobre: 'Sobre', tecnologias: 'Tech', experiencia: 'Exper.', estudio: 'Estúdio',
}

type WindowState = 'open' | 'minimizing' | 'hidden' | 'restoring'

function Clock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'}))
    update()
    const tick = setInterval(update, 10000)
    return () => clearInterval(tick)
  }, [])
  return <time className="clock">{time}</time>
}

type Props = {
  children: ReactNode
  theme: string
  toggleTheme: () => void
  open: (panel: 'palette' | 'settings') => void
  replayIntro: () => void
  suspended: boolean
}

export function Desktop({ children, theme, toggleTheme, open, replayIntro, suspended }: Props) {
  const { hash, pathname, key } = useLocation()
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [phase, setPhase] = useState<WindowState>('open')
  const minimized = phase === 'hidden' || phase === 'minimizing'
  const [zoom, setZoom] = useState(false)
  const [menu, setMenu] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [visible, setVisible] = useState(true)
  const motion = ready && !paused && !reduced && visible && !suspended
  const contentMotion = motion && !minimized
  const shortcuts = useRef<HTMLElement>(null)
  useDesktopPointer(shortcuts)
  const flight = useRef<Animation | null>(null)
  const frame = useRef<HTMLDivElement>(null)
  const start = useRef<HTMLButtonElement>(null)
  const task = useRef<HTMLButtonElement>(null)
  const drag = useRef<{x: number; y: number; left: number; top: number} | null>(null)
  // A URL fragment isn't sent to the server. Use it only after hydration.
  const id = ready ? hash.slice(1) : ''
  const section = id.startsWith('skill-') ? 'tecnologias' : id === 'devlab' ? 'experiencia' : id
  const project = projects.find(item => projectPath(item.slug) === pathname.replace(/\/?$/, '/'))
  const active = pathname !== '/' ? 'detail' : apps.find(app => app.id === section)?.id || 'inicio'
  const title = active === 'inicio' ? 'erick.exe' : active === 'detail' ? project?.name || '404' : apps.find(app => app.id === active)?.label
  const icon = active === 'detail' ? 'projetos' : active

  function resetPosition() {
    drag.current = null
    frame.current?.style.removeProperty('translate')
  }
  useEffect(() => {
    setReady(true)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(motion.matches)
    const onVisibility = () => setVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    update()
    motion.addEventListener('change', update)
    window.addEventListener('resize', resetPosition)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      motion.removeEventListener('change', update)
      window.removeEventListener('resize', resetPosition)
    }
  }, [])
  useLayoutEffect(() => {
    setMenu(false)
    setPhase('open')
    flight.current?.cancel()
    flight.current = null
    resetPosition()
    if (!ready) return
    const box = frame.current?.querySelector('.window-content')
    if (box) box.scrollTop = 0
    if (hash || pathname !== '/') frame.current?.focus({preventScroll:true})
  }, [key, ready, hash, pathname])
  const previousApp = useRef('')
  useLayoutEffect(() => {
    if (!ready) return
    const previous = previousApp.current
    previousApp.current = active
    const node = frame.current
    if (!motion || !node?.animate || previous === active || !previous) return
    const opening = node.animate([
      { transform: 'translateY(6px) scale(.985)', opacity: .78 },
      { transform: 'none', opacity: 1 },
    ], { duration: 195, easing: 'cubic-bezier(.2,.75,.3,1)' })
    return () => opening.cancel()
  }, [active, ready, motion, phase])

  // Measure only at the endpoints. A translated or maximized window still
  // folds into its own taskbar icon without changing its layout or scroll.
  useLayoutEffect(() => {
    if (phase === 'open' || phase === 'hidden') {
      flight.current?.cancel()
      flight.current = null
      return
    }
    const node = frame.current
    const target = task.current
    const leaving = phase === 'minimizing'
    if (!leaving) node?.focus({ preventScroll: true })
    const finish = () => setPhase(leaving ? 'hidden' : 'open')
    if (!motion || !node?.animate || !target) {
      finish()
      return
    }
    if (flight.current) {
      flight.current.onfinish = finish
      flight.current.reverse()
      return
    }
    const from = node.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const dx = to.left + to.width / 2 - from.left - from.width / 2
    const dy = to.top + to.height / 2 - from.top - from.height / 2
    const scale = Math.min(to.width / from.width, to.height / from.height)
    flight.current = node.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0 },
    ], {
      duration: 235, direction: leaving ? 'normal' : 'reverse',
      easing: leaving ? 'cubic-bezier(.5,0,.7,.3)' : 'cubic-bezier(.2,.8,.3,1)',
      fill: 'both',
    })
    flight.current.onfinish = finish
  }, [phase, motion])
  useEffect(() => () => flight.current?.cancel(), [])

  useEffect(() => {
    if (!menu) return
    document.querySelector<HTMLElement>('#start-menu a')?.focus()
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenu(false); start.current?.focus() }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])

  function grab(event: PointerEvent<HTMLElement>) {
    const node = frame.current
    if (!node || zoom || event.button !== 0 || (event.target as Element).closest('button') || innerWidth <= 940 || innerHeight <= 540) return
    const {left,top} = node.getBoundingClientRect()
    const area = node.parentElement!.getBoundingClientRect()
    drag.current = {x:event.clientX-left, y:event.clientY-top, left:area.left, top:area.top}
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function move(event: PointerEvent<HTMLElement>) {
    const node = frame.current
    if (!node || !drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const area = node.parentElement!
    const x = Math.min(area.clientWidth - node.offsetWidth, Math.max(0, event.clientX-drag.current.x-drag.current.left))
    const y = Math.min(area.clientHeight - node.offsetHeight, Math.max(0, event.clientY-drag.current.y-drag.current.top))
    node.style.translate = (x-node.offsetLeft) + 'px ' + (y-node.offsetTop) + 'px'
  }
  function maximize() { resetPosition(); setZoom(value => !value) }
  function minimize() {
    task.current?.focus({ preventScroll: true })
    setPhase('minimizing')
  }
  function close() {
    if (active === 'inicio') { minimize(); return }
    setZoom(false)
    navigate(active === 'detail' ? '/#projetos' : '/#inicio')
  }
  return <div className="desktop" data-ready={ready} data-active={active} data-zoom={zoom && phase !== 'hidden'} data-motion={contentMotion ? 'on' : 'off'}>
    <NightScene paused={!motion}/>
    <nav ref={shortcuts} className="shortcuts" aria-label="Área de trabalho" hidden={zoom && !minimized}>
      {apps.slice(1).map(app => <Link key={app.id} to={'/#'+app.id} aria-label={app.label} aria-current={active === app.id && !minimized ? 'location' : undefined}>
        <PixelIcon name={app.id}/>
        <span className="shortcut-label">{app.label}</span>
        <span className="shortcut-small">{compactLabels[app.id] ?? app.label}</span>
      </Link>)}
    </nav>
    <div className="work-area">
      <div className="window" tabIndex={-1} ref={frame} hidden={phase === 'hidden'} inert={minimized}>
        <div className="titlebar" onPointerDown={grab} onPointerMove={move} onLostPointerCapture={() => { drag.current = null }}
          onDoubleClick={event => { if (!(event.target as Element).closest('button')) maximize() }}>
          <PixelIcon name={icon}/><span>{title}</span>
          <button aria-label="Minimizar janela" title="Minimizar" onClick={minimize}><Minus/></button>
          <button aria-label={zoom ? 'Restaurar tamanho' : 'Maximizar janela'} title={zoom ? 'Restaurar' : 'Maximizar'} onClick={maximize}>{zoom ? <Copy/> : <Square/>}</button>
          <button aria-label="Fechar janela" title="Fechar" onClick={close}><X/></button>
        </div>
        <div className="window-content"><MotionContext.Provider value={contentMotion}>{children}</MotionContext.Provider></div>
      </div>
    </div>

    <header className="taskbar">
      <div className="launcher" onBlur={e=>{ if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false) }}>
        <button id="menu-toggle" ref={start} aria-controls="start-menu" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu}
          onClick={() => setMenu(!menu)}><PixelIcon name="inicio"/>Iniciar</button>
        {menu && <nav id="start-menu" aria-label="Iniciar">
          <strong>Erick Hatano</strong>
          {apps.map(app => <Link to={'/#'+app.id} key={app.id}><PixelIcon name={app.id}/>{app.label}</Link>)}
          <button onClick={() => {setMenu(false); start.current?.focus(); open('palette')}}><Search/> Buscar</button>
        </nav>}
      </div>
      <button ref={task} className="task" aria-label={minimized ? 'Restaurar janela' : 'Ocultar janela'}
        onClick={() => minimized ? setPhase('restoring') : minimize()}
        aria-pressed={!minimized}><PixelIcon name={icon}/><span>{title}</span></button>
      <div className="tray">
        <button title="Buscar (Ctrl + K)" aria-label="Abrir menu de comandos" onClick={() => open('palette')}><Search/></button>
        <button title="Reproduzir introdução" aria-label="Reproduzir introdução" onClick={replayIntro}><RotateCcw/></button>
        <button aria-label={paused || reduced ? 'Iniciar animação' : 'Pausar animação'}
          disabled={reduced} title={reduced ? 'Movimento reduzido pelo sistema' : paused ? 'Iniciar animação' : 'Pausar animação'}
          onClick={()=>setPaused(!paused)}>{paused || reduced ? <Play/> : <Pause/>}</button>
        <button title="Alternar tema" aria-label="Alternar tema" onClick={toggleTheme}>{theme === 'dark' ? <Sun/> : <Moon/>}</button>
        <button title="Configurações" aria-label="Configurações" onClick={() => open('settings')}><Settings2/></button>
        <Clock/>
      </div>
    </header>
  </div>
}
