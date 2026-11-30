import { Braces, Code2, Database, FlaskConical, Layers3, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { lab, skills } from '../data/site'

const skillIcons = [Code2, Braces, Database, Layers3, FlaskConical]
const highlights = [
  ['React', 'react'],
  ['TypeScript', 'typescript'],
  ['Spring Boot', 'springboot'],
  ['Node.js', 'nodedotjs'],
  ['PostgreSQL', 'postgresql'],
] as const
const skillId = (name: string) => 'skill-' + name.toLowerCase().replaceAll(' ', '-')

function ProfileNote({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="profile-note">
    <details>
      <summary>{title}<Plus size={18} aria-hidden="true"/></summary>
      {children}
    </details>
  </section>
}

export function Profile() {
  return <section className="shell profile-section" id="sobre" aria-labelledby="about-title">
    <div className="profile-intro" data-reveal>
      <h2 id="about-title" className="section-title">Sobre mim</h2>
      <p className="profile-lead">Sou Erick Hatano, estudante de Tecnologia da Informação. Desenvolvo da interface à API e gosto de entender como a aplicação se mantém em operação.</p>
      <p>Já trabalhei com catálogo e autenticação no VÉRTA, inspeção de repositórios no CodeAtlas e, em grupo, com uma revista interativa sobre a Colômbia.</p>
      <Link className="text-link" to="/#experiencia">Experiência em projetos</Link>
    </div>

    <div className="profile-notes" data-reveal>
      <h2 className="section-title">Tecnologias que uso</h2>
      <ul className="featured-skills">
        {highlights.map(([name, icon]) => <li key={name}>
          <Link to={'/#' + skillId(name)}>
            <img src={'/media/icons/' + icon + '.svg'} alt="" width="26" height="26" loading="lazy"/>
            <span>{name}</span>
          </Link>
        </li>)}
      </ul>

      <ProfileNote id="tecnologias" title="Ver todas as tecnologias">
        <div className="skills">{skills.map(({ title, items }, index) => {
          const CategoryIcon = skillIcons[index]
          return <article key={title} className="skill-row">
            <h3><CategoryIcon size={19}/>{title}</h3>
            <ul>{items.map(([name, icon, applied]) => <li key={name} id={skillId(name)}>
              {icon ? <img src={'/media/icons/' + icon + '.svg'} alt="" width="16" height="16" loading="lazy"/> : <Code2 size={16}/>}
              {name}{applied ? <small className="sr-only">Usado em projetos</small> : <small>Em estudo</small>}
            </li>)}</ul>
          </article>
        })}</div>
      </ProfileNote>
      <ProfileNote id="experiencia" title="Experiência em projetos">
        <ul className="experience-list">
          <li>No VÉRTA, trabalhei com catálogo, autenticação e integração entre interface e API.</li>
          <li>No CodeAtlas, explorei a inspeção de repositórios e a publicação de uma API com Cloudflare Workers e Neon.</li>
          <li>Em grupo, desenvolvi a revista interativa Colombia Unveiled.</li>
        </ul>
      </ProfileNote>
      <ProfileNote id="devlab" title="DevLab">
        <ul className="lab-list">{lab.map(item => <li key={item.name}>
          <div><h3>{item.name}</h3><p>{item.description}</p></div><span className="lab-status">{item.status}</span>
        </li>)}</ul>
      </ProfileNote>
    </div>
  </section>
}
