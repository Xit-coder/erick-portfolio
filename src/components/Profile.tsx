import { ArrowUpRight, Blocks, Bot, BrainCircuit, Code2, Database, FlaskConical, Plus, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projectPath } from '../data/projects'
import { lab, skills, type Skill } from '../data/site'

const studying = skills.flatMap(category => category.items.filter(([, , applied]) => !applied))
const skillIcons: Record<string, typeof Code2> = {
  SQL: Database,
  'CI/CD': Workflow,
  'Engenharia de software': Blocks,
  'Inteligência artificial': BrainCircuit,
  Automações: Bot,
}
const experience = [
  { slug: 'verta', name: 'VÉRTA', role: 'Integrei o catálogo à API em Java com Spring Boot e trabalhei na autenticação de empresas e startups.' },
  { slug: 'prumo', name: 'Prumo', role: 'Desenvolvi um painel de orçamento que cruza o salário com os vencimentos e mostra quando o dinheiro pode faltar antes do próximo pagamento.' },
  { slug: 'colombia-unveiled', name: 'Colombia Unveiled', role: 'Em equipe, criei uma revista interativa sobre a Colômbia com um modo de apresentação para a sala de aula.' },
]

function SkillList({ items }: { items: Skill[] }) {
  return <ul className="skill-list">{items.map(([name, icon]) => {
    const Icon = skillIcons[name] || Code2
    return <li key={name} id={'skill-' + name.toLowerCase().replaceAll(' ', '-')}>
      {icon ? <span aria-hidden="true" style={{ maskImage: 'url(/media/icons/' + icon + '.svg)' }}/> : <Icon size={18} aria-hidden="true"/>}
      {name}
    </li>
  })}</ul>
}

export function Profile() {
  return <div className="shell">
    <section className="about" id="sobre" aria-labelledby="about-title">
      <div data-reveal>
        <h2 id="about-title" className="section-title">Sobre mim<span className="accent" aria-hidden="true">.</span></h2>
        <p className="about-lead">Sou o Erick Hatano, estudante de Tecnologia da Informação e desenvolvedor full stack. Gosto de entender o que acontece entre um clique e a resposta que aparece na tela.</p>
        <p>No <Link to={projectPath('linkflow')}>LinkFlow</Link>, por exemplo, tive que resolver uma questão bem prática. Como contar os cliques em um link sem atrasar a chegada de quem clicou ao site de destino?</p>
      </div>
      <section className="motivation" aria-labelledby="motivation-title">
        <h3 id="motivation-title">Por que estudo tecnologia e IA?</h3>
        <p>Gosto de aprender fazendo testes. Às vezes, mudar uma linha de código e ver o resultado na tela é o que me faz entender um conceito que parecia complicado.</p>
        <p>O que me intriga na inteligência artificial é como duas maneiras de fazer a mesma pergunta podem levar a respostas tão diferentes. Se a IA me sugere duas soluções para um problema de programação, quero testar as duas e descobrir onde cada uma funciona ou falha.</p>
      </section>
      <Link className="button secondary" to="/#experiencia">Minha experiência <ArrowUpRight size={16}/></Link>
    </section>

    <section className="profile-grid" id="tecnologias" aria-labelledby="tech-title">
      <div data-reveal>
        <h2 id="tech-title" className="section-title">Tecnologias<span className="accent" aria-hidden="true">.</span></h2>
        <p>Nos meus projetos, uso React e TypeScript para construir interfaces, Java e Node.js para criar APIs e Python para automatizar tarefas.</p>
      </div>
      <div data-reveal>
        {skills.map(({ title, items }) => <div className="skill-group" key={title}>
          <h3>{title}</h3>
          <SkillList items={items.filter(([, , applied]) => applied)}/>
        </div>)}
        <div className="skill-group studying">
          <h3>Em estudo</h3>
          <SkillList items={studying}/>
        </div>
      </div>
    </section>

    <section className="profile-grid" id="experiencia" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title" data-reveal>Experiência<span className="accent" aria-hidden="true">.</span></h2>
      <div data-reveal>
        <ul className="experience-list">{experience.map(({ slug, name, role }) =>
          <li key={slug}>
            <h3><Link to={projectPath(slug)}>{name} <ArrowUpRight size={19}/></Link></h3>
            <p>{role}</p>
          </li>
        )}</ul>
        <details id="devlab" className="devlab">
          <summary><FlaskConical size={18}/> DevLab · Próximos projetos <Plus size={18}/></summary>
          <ul>{lab.map(item => <li key={item.name}>
            <h3>{item.name}</h3><span>{item.status}</span>
            <p>{item.description}</p>
          </li>)}</ul>
        </details>
      </div>
    </section>
  </div>
}

export function DesktopIllustration() {
  return <svg className="desktop-art" aria-hidden="true" data-reveal viewBox="0 0 160 106" shapeRendering="crispEdges">
    <defs>
      <linearGradient id="case-blue" x2="0" y2="1">
        <stop stopColor="#3374dc"/>
        <stop offset="1" stopColor="#15245c"/>
      </linearGradient>
      <radialGradient id="crt-screen">
        <stop stopColor="#1148a3"/>
        <stop offset="1" stopColor="#031332"/>
      </radialGradient>
      <pattern id="crt-lines" width="1" height="2" patternUnits="userSpaceOnUse">
        <path fill="#00c3ff" opacity=".1" d="M0 0h1v1H0z"/>
      </pattern>
      <pattern id="keys" width="5" height="3" patternUnits="userSpaceOnUse">
        <path fill="#3269c4" d="M0 0h4v2H0z"/>
        <path fill="#66d5ff" d="M0 0h4v1H0z"/>
      </pattern>
      <path id="star" d="M0-4h1v3h1v1h2v1H2v1H1v3H0V2h-1V1h-2V0h2v-1h1z"/>
    </defs>
    <g fill="#61d4ff">
      <use href="#star" x="25" y="32"/><use href="#star" x="126" y="18"/>
      <path d="M12 42h1v1h-1zM37 15h2v2h-2zM134 35h1v1h-1zM144 47h2v2h-2zM18 21h1v1h-1z"/>
    </g>
    <path fill="#152452" d="M5 86h12v-2h22v-3h72v2h35v3h9v1h-12v2h-25v4h-9v3H42v-3h-5v-4H16v-2H5z"/>
    <path fill="#3778cf" d="M9 85h137v1H9z"/>
    {/* Monitor e gabinete */}
    <path fill="#060c24" d="M48 12h56v2h3v2h3v48h-3v3h-7v2h9v2h2v12H41V71h2v-2h8v-2h-7v-3h-3V16h3v-2h4z"/>
    <path fill="url(#case-blue)" d="M47 13h56v2h4v2h1v46h-3v2H46v-2h-3V17h2v-2h2zM43 71h66v10H43z"/>
    <path fill="#122159" d="M103 15h3v2h2v46h-3v2h-2zM100 71h9v10h-9zM52 67h47v2H52z"/>
    <path fill="#83d8ff" d="M47 13h56v1H47zM45 15h2v1h-2zM43 17h1v43h-1zM43 71h57v1H43z"/>
    <path fill="#040a22" d="M51 17h45v2h4v3h2v31h-2v3h-4v2H51v-2h-3v-3h-2V22h2v-3h3zM79 75h18v2H79zM47 74h13v5H47z"/>
    <path fill="url(#crt-screen)" d="M52 19h43v2h3v3h2v27h-2v3h-3v2H52v-2h-2v-3h-2V24h2v-3h2z"/>
    <path fill="url(#crt-lines)" d="M50 22h48v31H50z"/>
    <path fill="#1b6ac1" d="M53 22h14v1H53zM51 24h2v5h-2zM92 52h4v-3h1v4h-5z"/>
    <path fill="#5df6ff" d="M68 42h2v2h8v-2h2v3h-2v1h-8v-1h-2zM95 60h4v2h-4zM49 76h4v1h-4z"/>
    <g className="crt-eyes">
      <path fill="#5df6ff" d="M62 31h4v8h-4zM82 31h4v8h-4z"/>
      <path fill="#d4fdff" d="M62 31h3v2h-3zM82 31h3v2h-3z"/>
    </g>
    <path fill="#ff82ce" d="M57 41h6v2h-6zM85 41h6v2h-6zM55 76h3v1h-3z"/>
    <path fill="#0a143d" d="M48 60h12v2H48zM79 60h6v2h-6zM87 60h6v2h-6z"/>
    {/* Teclado */}
    <path fill="#060c24" d="M45 82h60v3h2v3h2v3h2v4H39v-4h2v-3h2v-3h2z"/>
    <path fill="url(#keys)" d="M46 84h58v3h2v3h2v2H42v-2h2v-3h2z"/>
    <path fill="#50bbff" d="M41 93h68v1H41zM62 90h26v1H62z"/>
    {/* Planta e café */}
    <path fill="#10495b" d="M27 72V55h2v17zM14 54h6v2h4v3h3v5h-6v-2h-4v-3h-3zM29 61h3v-5h6v6h-3v3h-6z"/>
    <path fill="#18aeb5" d="M24 45h4v3h3v6h-2v3h-3v-4h-2zM29 54h3v-4h5v-2h3v5h-4v2h-7zM24 66h-4v-2h-7v4h5v2h6z"/>
    <path fill="#74f7d1" d="M25 45h2v6h-2zM32 50h5v2h-5zM14 54h6v2h-6zM33 56h5v2h-5zM13 64h6v1h-6z"/>
    <path fill="url(#case-blue)" d="M17 69h22v5h-2v6h-2v5H21v-5h-2v-6h-2zM117 69h18v3h6v9h-6v2h-2v2h-14v-2h-2z"/>
    <path fill="#77d6ff" d="M17 69h22v1H17zM35 74h2v6h-2zM117 69h18v2h-18zM117 71h2v11h-2z"/>
    <path fill="#071637" d="M135 74h4v5h-4zM119 70h14v1h-14z"/>
    <path fill="#6290e1" opacity=".8" d="M126 65h-2v-5h2v-3h2v-4h-2v-4h2v3h2v6h-2v3h-2z"/>
  </svg>
}
