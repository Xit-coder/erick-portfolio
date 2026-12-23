import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Desktop } from './components/Desktop'
import Intro, { IntroPreview } from './components/Intro'
import { pageMetadata } from './data/seo'
import { prefersReducedMotion, readStorage, writeStorage } from './lib/browser'
import { usePageNavigation } from './lib/navigation'
import Home from './pages/Home'
import type { StudioDraft } from './studio/Studio'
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
  const [panel, setPanel] = useState<Panel>(null)
  const [feedback, setFeedback] = useState('')
  // A draft survives client-side route changes only. Saving remains explicit.
  const studioDraft = useRef<StudioDraft | null>(null)
  const { pathname } = useLocation()
  usePageNavigation()

  const finishIntro = useCallback(() => setIntro(null), [])
  const introUnavailable = useCallback(() => {
    setIntro('unavailable')
  }, [])
  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f5f8ff' : '#10182f')
    writeStorage('portfolio-theme', next)
    setTheme(next)
  }, [])
  const replayIntro = useCallback(() => {
    setPanel(null)
    setIntro(prefersReducedMotion() ? 'static' : 'playing')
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
    <a className="skip-link" href="#conteudo" onClick={event => {
      // Hashes select desktop apps. Move focus without switching the active app.
      const main = document.getElementById('conteudo')
      if (!main) return
      event.preventDefault()
      if (main.closest('[hidden], [inert]')) {
        document.querySelector<HTMLButtonElement>('.task')?.focus()
        return
      }
      main.tabIndex = -1
      main.focus({ preventScroll: true })
    }}>Pular para o conteúdo</a>
    <Desktop theme={theme} toggleTheme={toggleTheme} open={setPanel} replayIntro={replayIntro} suspended={intro !== null}>
      <Routes>
        <Route path="/" element={<Home studioDraft={studioDraft}/>}/>
        <Route path="/projetos/:slug" element={<ProjectPage/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </Desktop>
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
