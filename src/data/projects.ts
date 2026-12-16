export type Shot = { file: string; label: string; alt: string }
export type Project = {
  slug: string; name: string; category: string; status: string; summary: string
  overview: string; problem: string; solution: string; architecture: string
  challenge: string; lesson: string; stack: string[]; features: string[]; shots: Shot[]
  repository?: string; demo?: string; role?: string; note: string
}

export const projects: Project[] = [
  {
    slug: 'verta', name: 'VÉRTA', category: 'Full Stack', status: 'Em desenvolvimento',
    summary: 'Um catálogo onde empresas encontram soluções de startups e negociam propostas.',
    overview: 'Na VÉRTA, uma startup publica uma solução e uma empresa pode encontrá-la no catálogo, pedir uma proposta e marcar uma reunião. Trabalhei na ligação entre o catálogo e a API.',
    problem: 'Encontrar fornecedores adequados e levar uma negociação adiante exige organizar informações que costumam ficar dispersas.',
    solution: 'Reunir catálogo, autenticação, perfis de empresa e startup, propostas e comunicação em uma aplicação com áreas dedicadas a cada papel.',
    architecture: 'Interface em HTML, CSS e JavaScript, API REST em Spring Boot e persistência com JPA. O desenvolvimento local usa H2. O perfil de produção prevê PostgreSQL com migrações Flyway.',
    challenge: 'Coordenar as permissões entre os diferentes perfis e manter os dados consistentes ao migrar do H2 para PostgreSQL.',
    lesson: 'Separar regras de domínio dos controladores e testar os fluxos com bancos isolados facilita evoluir o produto e as migrações.',
    stack: ['Java', 'Spring Boot', 'JavaScript', 'HTML', 'CSS', 'PostgreSQL', 'Neon', 'Flyway'],
    features: ['Marketplace e catálogo de produtos e serviços', 'Autenticação e papéis de empresa, startup e administração', 'Painéis administrativos e por perfil', 'Conversas, notificações, propostas e reuniões'],
    shots: [
      { file: 'verta-home', label: 'Página inicial', alt: 'Página inicial do VÉRTA Marketplace' },
      { file: 'verta-catalog', label: 'Catálogo', alt: 'Catálogo do VÉRTA com filtros e soluções cadastradas' },
      { file: 'verta-dashboard', label: 'Painel de startup', alt: 'Painel da startup de demonstração no VÉRTA' },
    ],
    role: 'Catálogo, autenticação e integração entre interface e API.',
    note: 'Capturas do ambiente local com dados de demonstração. Código em repositório privado.',
  },
  {
    slug: 'linkflow', name: 'LinkFlow', category: 'Full Stack', status: 'Publicado',
    summary: 'Links curtos, QR Codes e um painel para acompanhar os cliques de cada campanha.',
    overview: 'Quem clica em um link curto quer chegar ao destino. Quem criou o link quer saber se a campanha funcionou. No LinkFlow, precisei conciliar essas duas necessidades.',
    problem: 'Links extensos dificultam o compartilhamento, e destinos indisponíveis podem prejudicar campanhas.',
    solution: 'Oferecer encurtamento, personalização, organização por pastas, analytics e monitoramento de destinos.',
    architecture: 'Interface React e TypeScript, API REST em Node.js e persistência PostgreSQL no Neon, com publicação em Cloudflare Pages e Render.',
    challenge: 'Manter redirecionamentos confiáveis, proteger os recursos de cada conta e registrar acessos sem prejudicar a experiência.',
    lesson: 'Testar redirecionamentos, persistência e integrações separadamente facilita a evolução da plataforma.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Neon', 'Render', 'Cloudflare', 'Express', 'Drizzle ORM', 'Vite'],
    features: ['Encurtamento e personalização de URLs', 'Estatísticas de acessos', 'QR Codes e pastas', 'Monitoramento de destinos e contingência'],
    shots: [
      { file: 'linkflow-home', label: 'Página inicial', alt: 'Página inicial real do LinkFlow com o formulário de encurtamento' },
      { file: 'linkflow-analytics', label: 'Estatísticas', alt: 'Painel do LinkFlow com estatísticas e dados de uma campanha de teste' },
    ],
    demo: 'https://linkflow-ecl.pages.dev',
    note: 'Projeto publicado e em evolução. Capturas de verificação do projeto, com dados de teste no painel. Código em repositório privado.',
  },
  {
    slug: 'codeatlas', name: 'CodeAtlas', category: 'Ferramentas', status: 'Em desenvolvimento',
    summary: 'Uma ferramenta que lê os dados de um repositório do GitHub e identifica o último commit da branch principal.',
    overview: 'Qual versão do código estou olhando? Comecei o CodeAtlas por essa pergunta. A primeira versão consulta o GitHub para identificar o repositório, a branch padrão e o commit atual.',
    problem: 'Entender o ponto de entrada e a estrutura de um projeto novo costuma exigir várias consultas manuais.',
    solution: 'Na Fase 0, o workspace inspeciona metadados reais de repositórios GitHub e identifica o commit da branch padrão. A análise do código é prevista para fases posteriores.',
    architecture: 'Interface React e TypeScript com Vite e Tailwind CSS. API Hono em Cloudflare Workers, com diagnóstico PostgreSQL e migrações transacionais no Neon.',
    challenge: 'Tratar origem inválida, repositório inexistente, limites da API e banco indisponível sem interromper a interface.',
    lesson: 'Validar a conexão e o contrato de dados antes de adicionar o motor de análise torna cada etapa mais fácil de testar.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Hono', 'Cloudflare', 'PostgreSQL', 'Neon', 'Node.js'],
    features: ['Inspeção de metadados de repositórios públicos', 'Identificação do commit da branch padrão', 'Diagnóstico da API e do PostgreSQL', 'Migrações versionadas e testes'],
    shots: [
      { file: 'codeatlas-home', label: 'Workspace', alt: 'Workspace do CodeAtlas na Fase 0' },
      { file: 'codeatlas-inspect', label: 'Inspeção de origem', alt: 'Resultado da inspeção de um repositório GitHub no CodeAtlas' },
    ],
    demo: 'https://codeatlas.erickhatano.workers.dev',
    role: 'Inspeção de repositórios e publicação da API.',
    note: 'Código em repositório privado. Fase 0 publicada. Grafos, análise de símbolos e orquestração de ambientes estão pendentes.',
  },
  {
    slug: 'discord-bot-premium', name: 'Bot Discord Premium', category: 'Automação', status: 'Em desenvolvimento',
    summary: 'Moderação, tickets e automações para comunidades no Discord.',
    overview: 'No Discord, a mesma pessoa pode moderar uma comunidade e ser apenas visitante em outra. O bot verifica as permissões em cada servidor antes de executar os comandos.',
    problem: 'Manter uma comunidade organizada demanda repetir tarefas de moderação, atendimento e configuração.',
    solution: 'Concentrar as tarefas em comandos do Discord e oferecer uma interface web para consultar os servidores autorizados.',
    architecture: 'Bot em Python e discord.py, dashboard FastAPI, persistência com SQLAlchemy e módulo de autenticação Discord OAuth, desativado na versão revisada.',
    challenge: 'Aplicar permissões de moderação e licenças no contexto de cada servidor.',
    lesson: 'Isolar as regras de licenciamento e testar os estados de autenticação facilita validar a administração do bot.',
    stack: ['Python', 'discord.py', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    features: ['Comandos de moderação', 'Abertura e fechamento de tickets privados', 'Boas-vindas, economia e níveis', 'Licenciamento por servidor', 'Painel de consulta implementado, com acesso desativado nesta versão'],
    shots: [
      { file: 'discord-home', label: 'Página do bot', alt: 'Página inicial real do Bot Discord Premium' },
    ],
    note: 'Captura local da página pública. O painel possui implementação de consulta, mas permanece indisponível no estado atual do código.',
  },
  {
    slug: 'colombia-unveiled', name: 'Colombia Unveiled', category: 'Front-end', status: 'Publicado',
    summary: 'Revista digital interativa de turismo e cultura colombiana.',
    overview: 'Para um trabalho em grupo, precisávamos apresentar a Colômbia em inglês. Fizemos uma revista que dá para ler no celular e usar como apresentação em sala, com notas para quem está falando.',
    problem: 'O mesmo conteúdo precisava funcionar para a leitura individual e para uma apresentação em sala.',
    solution: 'Criar uma revista responsiva com roteiro, destinos e questionários, acompanhada de um conjunto de slides com notas para quem apresenta.',
    architecture: 'HTML semântico, CSS responsivo e módulos JavaScript para navegação, slides e quiz. Um service worker prepara os recursos para uso offline.',
    challenge: 'Sincronizar slides, notas e controles de apresentação, inclusive em telas pequenas e no modo tela cheia.',
    lesson: 'Compartilhar as perguntas entre os quizzes permite reutilizar conteúdo e preservar o estado independente de cada modo.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Nginx', 'Render'],
    features: ['Revista em inglês com destinos, cultura e gastronomia', 'Planejamento de itinerário interativo', 'Modo apresentação com notas sincronizadas', 'Questionários e ajustes de leitura', 'Cache para consulta offline'],
    shots: [
      { file: 'colombia-home', label: 'Capa da revista', alt: 'Capa real da revista digital Colombia Unveiled' },
      { file: 'colombia-quiz', label: 'Questionário', alt: 'Interface de questionário da revista Colombia Unveiled' },
    ],
    demo: 'https://colombia-unveiled.onrender.com',
    role: 'Desenvolvimento da revista em grupo.',
    note: 'Capturas da revista e do questionário. Código em repositório privado.',
  },
]

export const projectPath = (slug: string) => '/projetos/' + slug + '/'
export const shotPath = (file: string, thumbnail = false) => '/media/' + file + (thumbnail ? '-thumb' : '') + '.webp'

export function filterProjects(list: Project[], category: string, technology: string, status: string) {
  return list.filter(project => (!category || project.category === category)
    && (!technology || project.stack.includes(technology))
    && (!status || project.status === status))
}
