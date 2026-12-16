import { ArrowDown, ChevronRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Whatsapp } from '../components/BrandIcons'
import { Contact } from '../components/Contact'
import { GitHubActivity } from '../components/GitHubActivity'
import { NightScene } from '../components/NightScene'
import { Profile } from '../components/Profile'
import { ProjectList } from '../components/ProjectList'
import { profile } from '../data/site'

export default function Home({ introActive }: { introActive: boolean }) {
  return <main id="conteudo" className="home">
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <NightScene suspended={introActive}/>
      <div className="shell hero-inner">
        <div className="hero-text">
          <p className="hero-kicker" data-enter="kicker">Olá, eu sou</p>
          <h1 id="hero-title" data-enter="title">Erick <span>Hatano</span></h1>
          <p className="hero-role" data-enter="role"><ChevronRight aria-hidden="true" strokeWidth={3}/>Desenvolvedor Full Stack<span aria-hidden="true">_</span></p>
          <p className="hero-lead" data-enter="lead">Sou estudante de TI e desenvolvo aplicações web, APIs e automações, da interface ao banco de dados.</p>
          <div className="hero-actions" data-enter="actions">
            <Link className="button primary" to="/#projetos">Ver projetos <ArrowDown size={19}/></Link>
            <div className="social-links">
              <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={23}/></a>
              <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={22}/></a>
              <a href={profile.whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer"><Whatsapp size={24}/></a>
            </div>
          </div>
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
