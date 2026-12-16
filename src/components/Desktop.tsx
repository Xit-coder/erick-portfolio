import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Minus, Moon, Pause, Play, RotateCcw, Search, Settings2, Square, Sun, X, Copy } from 'lucide-react'
import { sections } from '../data/site'
import { projects, projectPath } from '../data/projects'
import { NightScene } from './NightScene'
import { PixelIcon } from './PixelIcon'

const apps = sections.map(([id, label]) => ({ id, label }))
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
  const [minimized, setMinimized] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [menu, setMenu] = useState(false)
  const [paused, setPaused] = useState(true)
  const frame = useRef<HTMLDivElement>(null)
  const start = useRef<HTMLButtonElement>(null)
  const task = useRef<HTMLButtonElement>(null)
  const drag = useRef<{x: number; y: number} | null>(null)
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
    const update = () => setPaused(motion.matches)
    update()
    motion.addEventListener('change', update)
    window.addEventListener('resize', resetPosition)
    return () => {
      motion.removeEventListener('change', update)
      window.removeEventListener('resize', resetPosition)
    }
  }, [])
  useEffect(() => {
    setMenu(false)
    setMinimized(false)
    resetPosition()
    if (!ready) return
    const box = frame.current?.querySelector('.window-content')
    if (box) box.scrollTop = 0
    if (hash || pathname !== '/') frame.current?.focus({preventScroll:true})
  }, [key, ready, hash, pathname])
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
    drag.current = {x:event.clientX-left, y:event.clientY-top}
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function move(event: PointerEvent<HTMLElement>) {
    const node = frame.current
    if (!node || !drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const area = node.parentElement!
    const x = Math.min(area.clientWidth - node.offsetWidth, Math.max(0, event.clientX-drag.current.x))
    const y = Math.min(area.clientHeight - node.offsetHeight, Math.max(0, event.clientY-drag.current.y))
    node.style.translate = (x-node.offsetLeft) + 'px ' + (y-node.offsetTop) + 'px'
  }
  function maximize() { resetPosition(); setZoom(value => !value) }
  function minimize() {
    setMinimized(true)
    task.current?.focus()
  }
  function close() {
    setZoom(false)
    if (active === 'inicio') { resetPosition(); minimize() }
    else navigate(active === 'detail' ? '/#projetos' : '/#inicio')
  }
  return <div className="desktop" data-ready={ready} data-active={active} data-zoom={zoom && !minimized}>
    <NightScene paused={paused || suspended}/>
    <nav className="shortcuts" aria-label="Área de trabalho" hidden={zoom && !minimized}>
      {apps.slice(1).map(app => <Link key={app.id} to={'/#'+app.id} aria-current={active === app.id && !minimized ? 'location' : undefined}>
        <PixelIcon name={app.id}/><span>{app.label}</span>
      </Link>)}
    </nav>
    <div className="work-area">
      <div className="window" tabIndex={-1} ref={frame} hidden={minimized}>
        <div className="titlebar" onPointerDown={grab} onPointerMove={move} onLostPointerCapture={() => { drag.current = null }}
          onDoubleClick={event => { if (!(event.target as Element).closest('button')) maximize() }}>
          <PixelIcon name={icon}/><span>{title}</span>
          <button aria-label="Minimizar janela" title="Minimizar" onClick={minimize}><Minus/></button>
          <button aria-label={zoom ? 'Restaurar tamanho' : 'Maximizar janela'} title={zoom ? 'Restaurar' : 'Maximizar'} onClick={maximize}>{zoom ? <Copy/> : <Square/>}</button>
          <button aria-label="Fechar janela" title="Fechar" onClick={close}><X/></button>
        </div>
        <div className="window-content">{children}</div>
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
        onClick={() => {setMinimized(!minimized); if (minimized) requestAnimationFrame(() => frame.current?.focus())}}
        aria-pressed={!minimized}><PixelIcon name={icon}/><span>{title}</span></button>
      <div className="tray">
        <button title="Buscar (Ctrl + K)" aria-label="Abrir menu de comandos" onClick={() => open('palette')}><Search/></button>
        <button title="Reproduzir introdução" aria-label="Reproduzir introdução" onClick={replayIntro}><RotateCcw/></button>
        <button aria-label={paused ? 'Iniciar animação' : 'Pausar animação'} title={paused ? 'Iniciar animação' : 'Pausar animação'}
          onClick={()=>setPaused(!paused)}>{paused ? <Play/> : <Pause/>}</button>
        <button title="Alternar tema" aria-label="Alternar tema" onClick={toggleTheme}>{theme === 'dark' ? <Sun/> : <Moon/>}</button>
        <button title="Configurações" aria-label="Configurações" onClick={() => open('settings')}><Settings2/></button>
        <Clock/>
      </div>
    </header>
  </div>
}
