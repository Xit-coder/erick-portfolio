import { ArrowDown, ArrowUpRight, Mail, Plus, RotateCcw, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Contact } from '../components/Contact'
import { GitHubActivity } from '../components/GitHubActivity'
import { Profile } from '../components/Profile'
import { ProjectList } from '../components/ProjectList'
import { projectPath, projects, shotPath } from '../data/projects'

const heroProject = projects.find(project => project.slug === 'codeatlas')!
const heroCapture = heroProject.shots[1]

export default function Home({ openTerminal, replayIntro }: { openTerminal: () => void; replayIntro: () => void }) {
  return <main id="conteudo" className="home">
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-text">
          <p className="hero-kicker" data-enter="kicker"><span/> DESENVOLVIMENTO FULL STACK · PORTFÓLIO</p>
          <h1 id="hero-title" data-enter="title">Erick <span>Hatano</span></h1>
          <p className="hero-lead" data-enter="lead">Desenvolvo sistemas web<br className="wide-only"/> e automações.</p>
          <p className="hero-description" data-enter="description">Estudo Tecnologia da Informação e trabalho da interface à API, com prática em catálogos, painéis e integrações.</p>
          <div className="hero-actions" data-enter="actions">
            <Link className="button primary" to="/#projetos">Ver projetos <ArrowDown size={17}/></Link>
            <Link className="button secondary" to="/#contato">Entrar em contato <Mail size={16}/></Link>
          </div>
          <ul className="hero-stack" data-enter="stack" aria-label="Principais tecnologias">
            {([['openjdk', 'Java'], ['python', 'Python'], ['react', 'React'], ['postgresql', 'PostgreSQL'], ['typescript', 'TypeScript']] as const).map(([icon, name]) =>
              <li key={icon}><img src={'/media/icons/' + icon + '.svg'} alt="" width="19" height="19"/>{name}</li>)}
          </ul>
        </div>
        <figure className="hero-work" data-enter="work">
          <Link to={projectPath(heroProject.slug)} className="hero-work-link" aria-label="Ver estudo de caso do CodeAtlas">
            <img src={shotPath(heroCapture.file, true)}
              srcSet={shotPath(heroCapture.file, true) + ' 640w, ' + shotPath(heroCapture.file + '-832') + ' 832w, ' + shotPath(heroCapture.file) + ' 1200w'}
              sizes="(max-width: 759px) 92vw, (max-width: 1440px) 48vw, 670px"
              alt={heroCapture.alt} width="640" height="360" fetchPriority="high"/>
          </Link>
          <figcaption><span><strong>CodeAtlas</strong> · {heroCapture.label}</span>
            <Link to={projectPath(heroProject.slug)}>Estudo de caso <ArrowUpRight size={15} aria-hidden="true"/></Link>
          </figcaption>
        </figure>
      </div>
      <div className="shell hero-tools">
        <button type="button" onClick={replayIntro}><RotateCcw size={15}/> Ver introdução</button>
        <button type="button" onClick={openTerminal}><Terminal size={15}/> Abrir terminal</button>
      </div>
    </section>

    <section className="shell projects-section" id="projetos" aria-labelledby="project-title">
      <ProjectList/>
      <details className="github-disclosure">
        <summary>Atividade no GitHub <Plus size={16} aria-hidden="true"/></summary>
        <GitHubActivity/>
      </details>
    </section>

    <Profile/>
    <Contact/>
  </main>
}
