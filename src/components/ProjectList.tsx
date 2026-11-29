import { useState } from 'react'
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { filterProjects, projectPath, projects, shotPath, type Project } from '../data/projects'

const categories = [...new Set(projects.map(project => project.category))]
const techs = [...new Set(projects.flatMap(project => project.stack))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
const statuses = [...new Set(projects.map(project => project.status))]

export function ProjectCard({ project }: { project: Project }) {
  const shot = project.shots[0]
  return <article data-reveal className="related-project">
    <Link to={projectPath(project.slug)} aria-label={'Ver projeto ' + project.name}>
      {shot && <img src={shotPath(shot.file, true)} alt={shot.alt} loading="lazy" decoding="async" width="640" height="360"/>}
      <div><h3>{project.name}</h3><ArrowUpRight size={17} aria-hidden="true"/></div>
    </Link>
  </article>
}

function ShowcaseProject({ project, sizes }: { project: Project; sizes: string }) {
  const shot = project.shots[0]
  return <Link className="case-link" to={projectPath(project.slug)} aria-label={'Ver projeto ' + project.name}>
    {shot && <div className="case-image">
      <img src={shotPath(shot.file, true)}
        srcSet={shotPath(shot.file, true) + ' 640w, ' + shotPath(shot.file) + ' 1200w'}
        sizes={sizes} alt={shot.alt} loading="lazy" fetchPriority="low" decoding="async" width="640" height="360"/>
    </div>}
    <div className="case-body">
      <div className="case-meta"><span>{project.category}</span><span>{project.status}</span></div>
      <div className="case-title"><h3>{project.name}</h3><ArrowUpRight size={19} aria-hidden="true"/></div>
      <p>{project.summary}</p>
      <ul className="case-stack" aria-label="Tecnologias">
        {project.stack.slice(0, 5).map(tech => <li key={tech}>{tech}</li>)}
      </ul>
    </div>
  </Link>
}

export function ProjectList() {
  const [category, setCategory] = useState('')
  const [technology, setTechnology] = useState('')
  const [status, setStatus] = useState('')
  const filtered = filterProjects(projects, category, technology, status)
  const curated = filtered.length === projects.length
  const clear = () => { setCategory(''); setTechnology(''); setStatus('') }
  return <>
    <div className="project-heading" data-reveal>
      <p className="section-kicker">PORTFÓLIO / PROJETOS REAIS</p>
      <h2 id="project-title" className="section-title">Projetos em destaque</h2>
      <p className="project-subtitle">Explore aplicações, decisões técnicas e resultados de cada projeto.</p>
      <details className="project-filters">
        <summary><SlidersHorizontal size={16} aria-hidden="true"/> Filtrar projetos</summary>
        <div className="filters">
          <div className="filter-categories" role="group" aria-label="Filtrar por categoria">
            {['', ...categories].map(item => <button type="button" key={item} aria-pressed={category === item}
              onClick={() => setCategory(item)}>{item || 'Todos'}</button>)}
          </div>
          <div className="filter-selects">
            <select aria-label="Filtrar por tecnologia" value={technology} onChange={event => setTechnology(event.target.value)}>
              <option value="">Tecnologia</option>{techs.map(item => <option key={item}>{item}</option>)}
            </select>
            <select aria-label="Filtrar por status" value={status} onChange={event => setStatus(event.target.value)}>
              <option value="">Status</option>{statuses.map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
        </div>
      </details>
    </div>
    <p className="sr-only" role="status">{filtered.length} projetos encontrados</p>
    {filtered.length ? <ul className="project-showcase" data-curated={curated} aria-label="Projetos em destaque">
      {filtered.map((project, index) => <li key={project.slug} data-reveal>
        <ShowcaseProject project={project} sizes={curated && index >= 2
          ? '(max-width: 759px) 92vw, (max-width: 1040px) 46vw, 440px'
          : '(max-width: 759px) 92vw, (max-width: 1440px) 46vw, 690px'}/>
      </li>)}
    </ul> : <div className="empty"><p>Nenhum projeto corresponde aos filtros.</p><button className="button secondary" onClick={clear}>Limpar filtros</button></div>}
  </>
}
