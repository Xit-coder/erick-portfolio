import { ArrowDown, Mail, Plus, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Contact } from '../components/Contact'
import { GitHubActivity } from '../components/GitHubActivity'
import { Profile } from '../components/Profile'
import { ProjectList } from '../components/ProjectList'
import { HeroCarousel } from '../components/HeroCarousel'

export default function Home({ introActive, replayIntro }: { introActive: boolean; replayIntro: () => void }) {
  return <main id="conteudo" className="home">
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-text">
          <div className="hero-identity">
            <p className="hero-kicker" data-enter="kicker">Desenvolvimento full stack</p>
            <h1 id="hero-title" data-enter="title">Erick <span>Hatano</span></h1>
          </div>
          <div className="hero-bio">
            <p className="hero-lead" data-enter="lead">Desenvolvo sistemas web, automações e integrações.</p>
            <ul className="hero-stack" data-enter="stack" aria-label="Principais tecnologias">
              {([['react', 'React'], ['typescript', 'TypeScript'], ['springboot', 'Spring Boot'], ['python', 'Python'], ['postgresql', 'PostgreSQL']] as const).map(([icon, name]) =>
                <li key={icon}><img src={'/media/icons/' + icon + '.svg'} alt="" width="16" height="16" loading="lazy"/>{name}</li>)}
            </ul>
            <div className="hero-actions" data-enter="actions">
              <Link className="button primary" to="/#projetos">Ver projetos <ArrowDown size={16}/></Link>
              <Link className="button secondary" to="/#contato">Entrar em contato <Mail size={16}/></Link>
            </div>
          </div>
        </div>
        <HeroCarousel suspended={introActive}/>
        <div className="hero-tools">
          <button type="button" onClick={replayIntro}><RotateCcw size={15}/> Ver introdução</button>
        </div>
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
