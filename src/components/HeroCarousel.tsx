import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { projectPath, projects, shotPath } from '../data/projects'

export function HeroCarousel({ suspended }: { suspended: boolean }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const [inView, setInView] = useState(true)
  const [touching, setTouching] = useState(false)
  const carousel = useRef<HTMLElement>(null)
  const banner = useRef<HTMLAnchorElement>(null)
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null)
  const ignoreClick = useRef(false)
  const focusBanner = useRef(false)
  const count = projects.length
  const project = projects[index]
  const shot = project.shots.find(item => item.file === project.featureShot) ?? project.shots[0]

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    setPlaying(!media.matches)
    const updateMotion = () => { if (media.matches) setPlaying(false) }
    const updateVisibility = () => setVisible(!document.hidden)
    updateVisibility()
    media.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    const observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting)) : null
    if (carousel.current) observer?.observe(carousel.current)
    return () => {
      observer?.disconnect()
      media.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!playing || hovered || suspended || !visible || !inView || touching) return
    const timer = window.setTimeout(() => setIndex(value => (value + 1) % count), 6000)
    return () => window.clearTimeout(timer)
  }, [playing, hovered, suspended, visible, inView, touching, index, count])

  useEffect(() => {
    if (!focusBanner.current) return
    focusBanner.current = false
    banner.current?.focus({ preventScroll: true })
  }, [index])

  const move = (delta: number) => {
    setPlaying(false)
    setIndex(value => (value + delta + count) % count)
  }

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    ignoreClick.current = false
    if (event.pointerType !== 'touch' || !event.isPrimary) return
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    setTouching(true)
  }

  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipe.current
    if (!start || event.pointerId !== start.id) return
    swipe.current = null
    setTouching(false)
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.35) return
    ignoreClick.current = true
    move(dx < 0 ? 1 : -1)
  }

  return <section ref={carousel} className="hero-carousel" aria-label="Vitrine de projetos" aria-roledescription="carrossel"
    data-enter="work" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={event => {
      const control = event.target instanceof Element ? event.target.closest('[data-rotation-control]') : null
      if (!control || control.matches(':focus-visible')) setPlaying(false)
    }}
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
      event.preventDefault()
      focusBanner.current = event.target === banner.current
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }}>
    <div className="hero-carousel-bar">
      <h2 className="carousel-eyebrow">Vitrine de projetos</h2>
      <div className="carousel-controls">
        <span className="carousel-count">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
        <button data-rotation-control type="button" aria-label={playing ? 'Pausar rotação' : 'Iniciar rotação'}
          onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
        <button type="button" aria-label="Projeto anterior" onClick={() => move(-1)}><ArrowLeft size={19}/></button>
        <button type="button" aria-label="Próximo projeto" onClick={() => move(1)}><ArrowRight size={19}/></button>
      </div>
    </div>
    <div className="carousel-slide-wrap" aria-live={playing ? 'off' : 'polite'} onPointerDown={pointerDown} onPointerUp={pointerUp}
      onPointerCancel={() => { swipe.current = null; setTouching(false) }}
      onClickCapture={event => {
        if (!ignoreClick.current || event.detail === 0) return
        ignoreClick.current = false
        event.preventDefault()
      }}>
      <Link ref={banner} className="carousel-slide" key={project.slug} to={projectPath(project.slug)}
        data-project={project.slug} aria-label={'Conhecer ' + project.name}>
        <div className="carousel-media">
          <img src={shotPath(shot.file)} srcSet={shotPath(shot.file, true) + ' 640w, ' + shotPath(shot.file) + ' 1200w'}
            sizes="(max-width: 759px) calc(90vw - 18px), (max-width: 1510px) 54vw, 790px"
            alt={shot.alt} width="1200" height="675" fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" draggable={false}/>
        </div>
        <div className="carousel-copy">
          <span className="carousel-category">{project.category} <span aria-hidden="true">/</span> {project.status}</span>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <ul aria-label="Tecnologias do projeto">{project.stack.slice(0, 3).map(tech => <li key={tech}>{tech}</li>)}</ul>
          <span className="carousel-cta">Ver estudo de caso <ArrowUpRight size={17}/></span>
        </div>
      </Link>
    </div>
    <div className="carousel-tabs" role="group" aria-label="Escolher projeto">
      {projects.map((item, position) => <button key={item.slug} type="button"
        aria-label={'Mostrar ' + item.name} aria-current={position === index ? 'true' : undefined}
        onClick={() => { setPlaying(false); setIndex(position) }}>
        <span className="carousel-tab-index" aria-hidden="true">{String(position + 1).padStart(2, '0')}</span>
        <span className="carousel-tab-name">{item.name}</span>
      </button>)}
    </div>
  </section>
}
