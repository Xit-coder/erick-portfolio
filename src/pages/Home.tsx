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
        <HeroCarousel suspended={introActive}/>
      </div>
      <div className="shell hero-tools">
        <button type="button" onClick={replayIntro}><RotateCcw size={15}/> Ver introdução</button>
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
