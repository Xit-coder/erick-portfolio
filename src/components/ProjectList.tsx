import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, Columns2, LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import { PixelIcon } from './PixelIcon'
import { Link } from 'react-router-dom'
import { filterProjects, projectPath, projects, shotPath, type Project } from '../data/projects'
import { useMotion } from '../lib/motion'
import { usePreviewPointer } from '../lib/pointer'

const categories = [...new Set(projects.map(project => project.category))]
const techs = [...new Set(projects.flatMap(project => project.stack))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
const statuses = [...new Set(projects.map(project => project.status))]

export function ProjectAccess({ project }: { project: Project }) {
  return <a className="button primary" href={project.demo} target="_blank" rel="noopener noreferrer">
    {project.accessLabel ?? 'Acessar projeto'} <ArrowUpRight size={17} aria-hidden="true"/>
    <span className="sr-only"> (abre em nova aba)</span>
  </a>
}

export function ProjectCard({ project }: { project: Project }) {
  const shot = project.shots[0]
  return <article data-reveal className="related-project">
    <Link to={projectPath(project.slug)} aria-label={'Ver projeto ' + project.name}>
      {shot && <img src={shotPath(shot.file, true)} alt={shot.alt} loading="lazy" decoding="async" width="640" height="360"/>}
      <div><h3>{project.name}</h3><ArrowUpRight size={17} aria-hidden="true"/></div>
    </Link>
  </article>
}

function ShowcaseProject({ project }: { project: Project }) {
  const shot = project.shots[0]
  return <Link className="case-link" data-project={project.slug} to={projectPath(project.slug)} aria-label={'Ver projeto ' + project.name}>
    {shot && <div className="case-image">
      <picture>
        <source media="(max-width: 520px)" srcSet={shotPath(shot.file, true)}/>
        <img src={shotPath(shot.file, true)}
          srcSet={shotPath(shot.file, true) + ' 640w, ' + shotPath(shot.file) + ' 1200w'}
          sizes="(max-width: 699px) 86vw, (max-width: 1039px) 42vw, 400px" alt={shot.alt} loading="lazy" fetchPriority="low" decoding="async" width="640" height="360"/>
      </picture>
    </div>}
    <div className="case-body">
      <div className="case-meta"><span>{project.category}</span><span>{project.status}</span></div>
      <div className="case-title"><h3>{project.name}</h3><span className="case-arrow"><ArrowUpRight size={19} aria-hidden="true"/></span></div>
      <p>{project.summary}</p>
      <ul className="case-stack" aria-label="Tecnologias">
        {project.stack.slice(0, 3).map(tech => <li key={tech}>{tech}</li>)}
      </ul>
    </div>
  </Link>
}

function Explorer({ items }: { items: Project[] }) {
  const [selection, select] = useState('')
  const current = items.find(project => project.slug === selection) || items[0]
  const imageLink = useRef<HTMLAnchorElement>(null)
  const motion = useMotion()
  usePreviewPointer(imageLink, motion)
  const shot = current.shots[0]
  return <div className="explorer">
    <div className="files" role="group" aria-label="Pastas">
      {items.map(project => <button key={project.slug} aria-pressed={current === project} onClick={()=>select(project.slug)}>
        <PixelIcon name="projetos"/>{project.name}
      </button>)}
    </div>
    <article className="preview">
      <div className="preview-header">
        <h3 aria-live="polite">{current.name}</h3>
        <div className="preview-actions">
          <ProjectAccess project={current}/>
          <Link className="text-link" to={projectPath(current.slug)}>Detalhes</Link>
        </div>
      </div>
      {current.accessNote && <p className="access-note">{current.accessNote}</p>}
      <Link className="preview-image" ref={imageLink} to={projectPath(current.slug)} aria-label={'Ver projeto ' + current.name}>
        <img key={current.slug} alt={shot.alt} src={shotPath(shot.file)} width="1200" height="675"
          loading="lazy" decoding="async"/>
      </Link>
      <p>{current.summary}</p>
      <p className="stack">{current.stack.slice(0,4).join(' · ')}</p>
    </article>
  </div>
}

export function ProjectList() {
  const [category, setCategory] = useState('')
  const [technology, setTechnology] = useState('')
  const [status, setStatus] = useState('')
  const filtered = filterProjects(projects, category, technology, status)
  const [expanded, setExpanded] = useState(false)
  const [view, setView] = useState<'grid' | 'list' | 'explorer'>('grid')
  useEffect(() => setView('explorer'), [])
  const clear = () => { setCategory(''); setTechnology(''); setStatus('') }
  return <>
    <div className="project-heading" data-reveal>
      <h2 id="project-title" className="section-title">Meus projetos<span className="accent" aria-hidden="true">.</span></h2>
      <button className="filter-toggle" type="button" aria-expanded={expanded} aria-controls="project-filters" onClick={() => setExpanded(!expanded)}>
        <SlidersHorizontal size={16} aria-hidden="true"/> <span>Filtrar projetos</span>{(category || technology || status) && <b>{filtered.length}</b>}
      </button>
      <div className="view-mode" role="group" aria-label="Exibição dos projetos">
        <button type="button" title="Pastas" aria-label="Exibir em pastas" aria-pressed={view === 'explorer'} onClick={() => setView('explorer')}><Columns2 size={18}/></button>
        <button type="button" title="Grade" aria-label="Exibir em grade" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><LayoutGrid size={18}/></button>
        <button type="button" title="Lista" aria-label="Exibir em lista" aria-pressed={view === 'list'} onClick={() => setView('list')}><List size={20}/></button>
      </div>
      <div className="filters" id="project-filters" hidden={!expanded}>
        <div className="filter-categories" role="group" aria-label="Filtrar por categoria">
          {['', ...categories].map(item => <button type="button" key={item} aria-pressed={category === item}
            onClick={() => setCategory(item)}>{item || 'Todos'}</button>)}
        </div>
        <div className="filter-selects">
          {(category || technology || status) && filtered.length > 0 && <button className="text-link" onClick={clear}>Limpar filtros</button>}
          <select aria-label="Filtrar por tecnologia" value={technology} onChange={event => setTechnology(event.target.value)}>
            <option value="">Tecnologia</option>{techs.map(item => <option key={item}>{item}</option>)}
          </select>
          <select aria-label="Filtrar por status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">Status</option>{statuses.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>
    </div>
    <p className="sr-only" role="status">{filtered.length} projetos encontrados</p>
    {filtered.length ? view === 'explorer' ? <Explorer items={filtered}/> : <ul className="project-showcase" data-view={view} aria-label="Projetos em destaque">
      {filtered.map((project) => <li key={project.slug} data-reveal>
        <ShowcaseProject project={project}/>
      </li>)}
    </ul> : <div className="empty"><p>Nenhum projeto corresponde aos filtros.</p><button className="button secondary" onClick={clear}>Limpar filtros</button></div>}
  </>
}
