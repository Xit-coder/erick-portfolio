import { ArrowUp, RotateCcw } from 'lucide-react'
import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Brand, Header } from './components/Header'
import Intro, { IntroPreview } from './components/Intro'
import { pageMetadata } from './data/seo'
import { prefersReducedMotion, readStorage, writeStorage } from './lib/browser'
import { usePageMotion } from './lib/navigation'
import Home from './pages/Home'
import { ProjectPage } from './pages/Project'
import { NotFound } from './pages/NotFound'

const Palette = lazy(() => import('./components/Palette'))
const Settings = lazy(() => import('./components/Settings'))
type Panel = 'palette' | 'settings' | null
type Theme = 'dark' | 'light'
type IntroMode = 'playing' | 'static' | 'unavailable' | null

class ToolBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

export function App() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [intro, setIntro] = useState<IntroMode>(null)
  const introRequested = useRef(false)
  const [panel, setPanel] = useState<Panel>(null)
  const [feedback, setFeedback] = useState('')
  const { pathname } = useLocation()
  usePageMotion(intro !== null)

  const finishIntro = useCallback(() => setIntro(null), [])
  const introUnavailable = useCallback(() => {
    setIntro(introRequested.current ? 'unavailable' : null)
  }, [])
  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#fbf8fd' : '#0c0812')
    writeStorage('portfolio-theme', next)
    setTheme(next)
  }, [])
  const replayIntro = useCallback(() => {
    introRequested.current = true
    setPanel(null)
    setIntro(prefersReducedMotion() ? 'static' : 'playing')
  }, [])

  useEffect(() => {
    if (window.location.pathname !== '/' || (window.location.hash && window.location.hash !== '#inicio') || prefersReducedMotion()) return
    try {
      if (sessionStorage.getItem('portfolio-intro-seen-v4')) return
      sessionStorage.setItem('portfolio-intro-seen-v4', '1')
      setIntro('playing')
    } catch {
      // Storage unavailable: keep the home usable and the replay button available.
    }
  }, [])
  useEffect(() => {
    const stored = readStorage('portfolio-theme')
    setTheme(stored === 'light' ? 'light' : 'dark')
  }, [])
  useEffect(() => {
    const metadata = pageMetadata(pathname)
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical && metadata.index) canonical.href = new URL(metadata.path, canonical.href).href
  }, [pathname])
  useEffect(() => {
    const openPalette = (event: KeyboardEvent) => {
      if (intro || event.key.toLowerCase() !== 'k' || (!event.metaKey && !event.ctrlKey)) return
      event.preventDefault()
      setPanel(current => current === 'palette' ? null : 'palette')
    }
    window.addEventListener('keydown', openPalette)
    return () => window.removeEventListener('keydown', openPalette)
  }, [intro])
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 3800)
    return () => clearTimeout(timer)
  }, [feedback])

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header theme={theme} toggleTheme={toggleTheme} open={setPanel}/>
    <Routes>
      <Route path="/" element={<Home introActive={intro !== null} replayIntro={replayIntro}/>}/>
      <Route path="/projetos/:slug" element={<ProjectPage/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    <footer className="footer">
      <div className="shell footer-inner">
        <Brand/>
        <div><button className="text-link" onClick={replayIntro}><RotateCcw size={16}/> Reproduzir introdução</button>
          <Link className="icon-button" to="/#inicio" aria-label="Voltar ao início"><ArrowUp size={19}/></Link></div>
      </div>
    </footer>
    {feedback && <div className="toast" role="status">{feedback}</div>}
    {intro === 'playing' && <ToolBoundary onFailure={introUnavailable}>
      <Intro close={finishIntro} unavailable={introUnavailable}/>
    </ToolBoundary>}
    {(intro === 'unavailable' || intro === 'static') && <IntroPreview close={finishIntro} failed={intro === 'unavailable'}/>}
    {panel && <ToolBoundary onFailure={() => { setPanel(null); setFeedback('A ferramenta está temporariamente indisponível.') }}>
      <Suspense fallback={<div className="toast" role="status">Carregando ferramenta…</div>}>
        {panel === 'palette' && <Palette close={() => setPanel(null)} theme={toggleTheme} replayIntro={replayIntro}/>}
        {panel === 'settings' && <Settings close={() => setPanel(null)} theme={theme} toggleTheme={toggleTheme} replayIntro={replayIntro}/>}
      </Suspense>
    </ToolBoundary>}
  </>
}
