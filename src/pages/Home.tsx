import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Whatsapp } from '../components/BrandIcons'
import { Contact } from '../components/Contact'
import { GitHubActivity } from '../components/GitHubActivity'
import { Profile, DesktopIllustration } from '../components/Profile'
import { ProjectList } from '../components/ProjectList'
import { profile } from '../data/site'

export default function Home() {
  return <main id="conteudo" className="home">
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="welcome">
        <DesktopIllustration/>
        <div className="identity">
          <h1 id="hero-title" data-enter="title">Erick Hatano</h1>
          <p className="role">Desenvolvedor Full Stack</p>
          <p><strong>Seja bem-vindo ao meu portfólio!</strong> Sou estudante de TI e gosto de aprender programando. Aqui você vai conhecer meus projetos e um pouco da minha história.</p>
          <div className="welcome-actions">
            <Link className="button primary" to="/#projetos">Ver projetos <ArrowRight size={19}/></Link>
            <Link className="text-link" to="/#sobre">Quem sou</Link>
          </div>
        </div>
      </div>
      <div className="social-links">
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/>GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn</a>
        <a href={profile.whatsapp} target="_blank" rel="noreferrer"><Whatsapp size={19}/>WhatsApp</a>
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
