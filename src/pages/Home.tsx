import { ArrowRight } from 'lucide-react'
import { Component, Suspense, lazy, useEffect, useState, type ReactNode, type RefObject } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Github, Linkedin, Whatsapp } from '../components/BrandIcons'
import { Contact } from '../components/Contact'
import { GitHubActivity } from '../components/GitHubActivity'
import { Profile, DesktopIllustration } from '../components/Profile'
import { ProjectList } from '../components/ProjectList'
import { profile } from '../data/site'
import type { StudioDraft } from '../studio/Studio'

const Studio = lazy(() => import('../studio/Studio'))

class StudioBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return <div className="shell section">
      <p role="alert">Não foi possível carregar o Estúdio Digital.</p>
      <button className="text-link" onClick={() => window.location.reload()}>Recarregar página</button>
    </div>
  }
}

export default function Home({ studioDraft }: { studioDraft: RefObject<StudioDraft | null> }) {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const [visited, setVisited] = useState(false)
  const [brief, setBrief] = useState<{ message: string }>()
  // The fragment only exists in the browser. Load once and retain unsaved edits.
  useEffect(() => { if (hash === '#estudio') setVisited(true) }, [hash])

  function contact(message: string) {
    setBrief({ message })
    navigate('/#contato')
  }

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
      <GitHubActivity/>
    </section>
    <Profile/>
    <Contact brief={brief}/>
    <section id="estudio" aria-label="Estúdio Digital">
      {visited ? <StudioBoundary>
        <Suspense fallback={<p className="shell section" role="status">Carregando Estúdio Digital…</p>}>
          <Studio draft={studioDraft} onContact={contact}/>
        </Suspense>
      </StudioBoundary> : <noscript>
        <div className="shell section">
          <h2>Estúdio Digital</h2>
          <p>Ative o JavaScript para personalizar um site de demonstração ou <a className="text-link" href="#contato">fale comigo</a>.</p>
        </div>
      </noscript>}
    </section>
  </main>
}
