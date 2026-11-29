import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectPath, projects, shotPath } from '../data/projects'

export function HeroCarousel({ suspended }: { suspended: boolean }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const count = projects.length
  const project = projects[index]
  const shot = project.shots[0]

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    setPlaying(!media.matches)
    const updateMotion = () => setPlaying(!media.matches)
    const updateVisibility = () => setVisible(!document.hidden)
    updateVisibility()
    media.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      media.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!playing || hovered || suspended || !visible) return
    const timer = window.setInterval(() => setIndex(value => (value + 1) % count), 6000)
    return () => window.clearInterval(timer)
  }, [playing, hovered, suspended, visible, count])

  const move = (delta: number) => {
    setPlaying(false)
    setIndex(value => (value + delta + count) % count)
  }
  const choose = (next: number) => {
    setPlaying(false)
    setIndex(next)
  }

  return <section className="hero-carousel" aria-label="Vitrine de projetos" aria-roledescription="carrossel"
    data-enter="work" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={event => { if (!event.currentTarget.contains(event.relatedTarget) && !(event.target instanceof Element && event.target.closest('[data-rotation-control]'))) setPlaying(false) }}>
    <div className="hero-carousel-bar">
      <span className="carousel-eyebrow">PROJETOS EM DESTAQUE</span>
      <div className="carousel-controls">
        <span className="carousel-count">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
        <button data-rotation-control type="button" aria-label={playing ? 'Pausar rotação' : 'Iniciar rotação'}
          onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={17}/> : <Play size={17}/>}</button>
        <button type="button" aria-label="Projeto anterior" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
        <button type="button" aria-label="Próximo projeto" onClick={() => move(1)}><ArrowRight size={20}/></button>
      </div>
    </div>
    <div className="carousel-slide-wrap" aria-live={playing ? 'off' : 'polite'}>
      <Link className="carousel-slide" key={project.slug} to={projectPath(project.slug)} aria-label={'Conhecer ' + project.name}>
        <div className="carousel-media">
          <img src={shotPath(shot.file)} srcSet={shotPath(shot.file, true) + ' 640w, ' + shotPath(shot.file) + ' 1200w'}
            sizes="(max-width: 759px) 94vw, (max-width: 1440px) 62vw, 900px"
            alt={shot.alt} width="1200" height="675" fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async"/>
        </div>
        <div className="carousel-copy">
          <span className="carousel-category">{project.category} · {project.status}</span>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <ul aria-label="Tecnologias do projeto">{project.stack.slice(0, 4).map(tech => <li key={tech}>{tech}</li>)}</ul>
          <span className="carousel-cta">Conhecer projeto <ArrowUpRight size={18}/></span>
        </div>
      </Link>
    </div>
    <div className="carousel-tabs" aria-label="Escolher projeto">
      {projects.map((item, position) => <button key={item.slug} type="button"
        aria-label={'Mostrar ' + item.name} aria-current={position === index ? 'true' : undefined} onClick={() => choose(position)}>
        <span className="carousel-tab-index">{String(position + 1).padStart(2, '0')}</span>
        <span>{item.name}</span>
      </button>)}
    </div>
  </section>
}
