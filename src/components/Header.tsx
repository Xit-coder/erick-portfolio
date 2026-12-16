import { ArrowUpRight, CodeXml, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile, sections } from '../data/site'

export function Brand() {
  return <Link className="brand" to="/#inicio" aria-label="Erick.dev, início">
    <CodeXml size={34} strokeWidth={2.65} aria-hidden="true"/><span>Erick<span className="accent">.dev</span></span>
  </Link>
}

const navigation = sections.filter(([id]) => id !== 'contato')

export function Header({ theme, toggleTheme, open }: {
  theme: string; toggleTheme: () => void; open: (panel: 'palette' | 'settings') => void
}) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('inicio')
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (pathname !== '/') return
    const anchors = [...document.querySelectorAll<HTMLElement>('main section[id]')]
      .filter(anchor => sections.some(([id]) => id === anchor.id))
    let frame = 0
    const update = () => {
      const line = Math.min(innerHeight * .35, 210)
      const visible = anchors.filter(anchor => anchor.getBoundingClientRect().top <= line).at(-1)
      setActive(scrollY + innerHeight >= document.documentElement.scrollHeight - 2 ? 'contato' : visible?.id || 'inicio')
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname, hash])
  useEffect(() => {
    if (!menu) return
    document.querySelector<HTMLElement>('#primary-navigation a')?.focus({ preventScroll: true })
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])
  useEffect(() => setMenu(false), [pathname, hash])
  const selected = pathname === '/' ? active : pathname.startsWith('/projetos/') ? 'projetos' : ''
  return <header className="header" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false)
  }}>
    <div className="shell header-inner" data-enter="header">
      <Brand/>
      <nav id="primary-navigation" aria-label="Navegação principal" className={menu ? 'nav-open' : ''}>
        {navigation.map(([id, label]) => <Link key={id} to={'/#' + id} onClick={() => setMenu(false)}
          aria-current={selected === id ? 'location' : undefined}>{label}</Link>)}
        <button className="mobile-search" onClick={() => {
          setMenu(false)
          document.getElementById('menu-toggle')?.focus()
          open('palette')
        }}><Search size={17}/> Buscar</button>
        <div className="mobile-socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
        </div>
      </nav>
      <div className="header-tools">
        <button className="icon-button search-trigger" onClick={() => open('palette')} aria-label="Abrir menu de comandos" title="Buscar (Ctrl + K)"><Search size={20}/></button>
        <button className="icon-button" onClick={toggleTheme} aria-label="Alternar tema" aria-pressed={theme === 'light'}>
          <span className="theme-dark"><Sun size={18}/></span><span className="theme-light"><Moon size={18}/></span>
        </button>
        <Link className="header-contact" to="/#contato" onClick={() => setMenu(false)} aria-current={selected === 'contato' ? 'location' : undefined}>Contato <ArrowUpRight size={17}/></Link>
        <button id="menu-toggle" className="icon-button menu-toggle" aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
          aria-controls="primary-navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <X size={21}/> : <Menu size={21}/>}
        </button>
      </div>
    </div>
  </header>
}
