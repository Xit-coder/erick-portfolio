import { ArrowLeft, Check } from 'lucide-react'
import { Github } from '../components/BrandIcons'
import { Link, useParams } from 'react-router-dom'
import { Gallery } from '../components/Gallery'
import { ProjectAccess, ProjectCard } from '../components/ProjectList'
import { projects } from '../data/projects'
import { NotFound } from './NotFound'

const outcomes: Record<string, string> = {
  verta: 'Na homologação, a empresa pode filtrar o catálogo e, na página da solução escolhida, pedir uma proposta ou agendar uma reunião com a startup.',
  linkflow: 'Quem organiza a campanha pode imprimir o QR Code em um cartaz, compartilhar o link curto nas redes e acompanhar os acessos pelo painel.',
  'forja-dev': 'O aluno pode escrever a regra de prioridade de um chamado em Java, testar a decisão nos exercícios e voltar à mesma aula para revisar o que errou.',
  prumo: 'No exemplo do aluguel, dá para ver em qual conta o dinheiro vai faltar na sexta e planejar uma transferência antes do vencimento.',
  'discord-bot-premium': 'A equipe pode atender um pedido em um ticket privado pelo Discord. As permissões de moderação valem apenas no servidor que as concedeu. O acesso ao painel web segue em revisão.',
  'colombia-unveiled': 'A turma pode responder às mesmas perguntas na revista e durante a apresentação. Cada modo guarda suas próprias respostas, então a leitura no celular não interfere no quiz em sala.',
}

function StoryTitle({ step, title }: { step: string; title: string }) {
  return <h2 className="story-title"><span aria-hidden="true">{step}</span>{title}</h2>
}

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound/>
  const number = String(projects.indexOf(project) + 1).padStart(2, '0')
  const facts = [
    ['Arquitetura', project.architecture],
    ['Desafios', project.challenge], ['Aprendizados', project.lesson],
  ]
  return <main id="conteudo" className="detail shell">
    <Link className="text-link back-link" to="/#projetos"><ArrowLeft size={18}/> Todos os projetos</Link>
    <div className="detail-heading" data-enter="title">
      <div>
        <div className="detail-meta"><p className="eyebrow">Estudo {number} / {project.category}</p></div>
        <h1>{project.name}</h1>
      </div>
      <div className="detail-summary">
        <span className="status">{project.status}</span>
        <div className="detail-links">
          <ProjectAccess project={project}/>
          {project.repository && <a className="button secondary" href={project.repository} target="_blank" rel="noreferrer"><Github size={17}/> Repositório público</a>}
        </div>
        {project.accessNote && <p className="access-note">{project.accessNote}</p>}
        <p>{project.overview}</p>
      </div>
    </div>
    <div className="story-context">
      <article><StoryTitle step="01" title="O problema"/><p>{project.problem}</p></article>
      <article><StoryTitle step="02" title="A solução"/><p>{project.solution}</p></article>
    </div>
    <StoryTitle step="03" title="A interface"/>
    <Gallery key={project.slug} shots={project.shots} name={project.name}/>
    <p className="detail-note">{project.note}</p>
    <article className="story-outcome">
      <StoryTitle step="04" title="Resultado"/>
      <p>{outcomes[project.slug] ?? project.summary}</p>
    </article>
    <div className="detail-grid">
      <div className="case-copy">{facts.map(([title, copy]) => <article key={title}><h2>{title}</h2><p>{copy}</p></article>)}</div>
      <aside className="project-aside">
        {project.role && <div className="project-role"><h2>Minha contribuição</h2><p>{project.role}</p></div>}
        <h2>Funcionalidades</h2>
        <ul>{project.features.map(feature => <li key={feature}><Check size={16}/>{feature}</li>)}</ul>
        <h2>Tecnologias</h2><div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        <h2>Status atual</h2><p>{project.status}</p>
      </aside>
    </div>
    <section className="related section">
      <h2>Projetos relacionados</h2>
      <div className="related-grid">{projects.filter(item => item.slug !== project.slug).map(item => <ProjectCard project={item} key={item.slug}/>)}</div>
    </section>
  </main>
}
