export type Shot = { file: string; label: string; alt: string }
export type Project = {
  slug: string; name: string; category: string; status: string; summary: string
  overview: string; problem: string; solution: string; architecture: string
  challenge: string; lesson: string; stack: string[]; features: string[]; shots: Shot[]
  repository?: string; demo: string; accessLabel?: string; accessNote?: string; aliases?: string[]; role?: string; note: string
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
      { file: 'verta-inicio', label: 'Página inicial', alt: 'Página inicial da VÉRTA com destaque para soluções empresariais' },
      { file: 'verta-catalogo', label: 'Catálogo', alt: 'Catálogo do VÉRTA Marketplace com filtros e soluções de IA corporativa' },
      { file: 'verta-solucao', label: 'Detalhe da solução', alt: 'VaultGen Knowledge, da Cognivault, com ações para solicitar proposta e agendar reunião' },
    ],
    demo: 'https://verta-fluxos-homologacao.erickhatano.workers.dev/',
    accessNote: 'Ambiente de homologação. A primeira visita pode demorar para carregar.',
    role: 'Catálogo, autenticação e integração entre interface e API.',
    note: 'Capturas da homologação da VÉRTA com dados fictícios. Código em repositório privado.',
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
    slug: 'forja-dev', name: 'Forja Dev', aliases: ['FrogaDev', 'ForjaDev'], category: 'Full Stack', status: 'Publicado',
    summary: 'Trilhas de Java, engenharia de software e IA com desafios de uma central de chamados fictícia.',
    overview: 'Como decidir se um chamado é urgente? No Forja Dev, essa pergunta vira um exercício de Java. A mesma central de suporte serve de cenário para estudar engenharia de software e inteligência artificial.',
    problem: 'Ao estudar assuntos em cursos separados, é difícil perceber como uma regra de negócio, um teste e uma decisão de projeto se relacionam.',
    solution: 'Organizei três trilhas em torno da mesma central de chamados. Cada aula combina explicações, perguntas comentadas e desafios que o aluno pode revisar com flashcards.',
    architecture: 'Interface em React e TypeScript com Vite e editor CodeMirror. A API em Java usa Spring Boot e JDBC. O PostgreSQL guarda as tentativas e o progresso, com migrações pelo Flyway.',
    challenge: 'Permitir que o aluno comece sem cadastro, retome o estudo no mesmo navegador e continue praticando quando o executor de Java estiver indisponível.',
    lesson: 'Separar a leitura das aulas, os quizzes e a execução do código permite que cada etapa funcione de forma independente.',
    stack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Vite', 'CodeMirror', 'JDBC', 'Flyway'],
    features: ['Três trilhas com seis aulas cada', 'Editor de Java com enunciados e testes', 'Revisão com flashcards e fichamentos', 'Exercícios para baixar e resolver localmente'],
    shots: [
      { file: 'forja-inicio', label: 'Visão geral', alt: 'Painel do Forja Dev com próxima aula, revisões e progresso nas três trilhas' },
      { file: 'forja-trilhas', label: 'Trilhas de estudo', alt: 'Sequência de seis aulas de Java, de lógica até testes e refatoração' },
      { file: 'forja-ide', label: 'Editor Java', alt: 'Editor de código com o desafio de classificar a prioridade de um chamado' },
    ],
    demo: 'https://forja-dev.erickhatano.workers.dev/',
    role: 'Desenvolvimento da plataforma de estudos, dos desafios e do acompanhamento de progresso.',
    note: 'Comece sem cadastro. O progresso fica associado ao navegador. Para executar os desafios quando o executor estiver indisponível, baixe os exercícios e use o JDK 21.',
  },
  {
    slug: 'prumo', name: 'Prumo', category: 'Full Stack', status: 'Em homologação',
    summary: 'Um painel que mostra quanto sobra do salário depois dos gastos e da reserva do mês.',
    overview: 'Quanto posso gastar até o próximo salário? Criei a Prumo para responder a essa pergunta levando em conta as contas que ainda vão vencer e o dinheiro que a pessoa quer guardar.',
    problem: 'O saldo de hoje pode dar uma falsa sensação de folga. Se o aluguel vence na sexta e o salário só cai na segunda, o mês pode fechar no positivo e ainda assim faltar dinheiro na sexta.',
    solution: 'A Prumo organiza os lançamentos por data e mostra o menor saldo previsto. Também permite acompanhar cada conta separadamente para identificar onde pode faltar dinheiro.',
    architecture: 'A interface em React e Vite roda na Cloudflare. Um Worker encaminha as chamadas para a API em Java e Spring Boot na Render. Os dados ficam no PostgreSQL da Neon, com migrações pelo Flyway.',
    challenge: 'Projetar o saldo de várias contas sem contar uma transferência entre elas como receita ou despesa.',
    lesson: 'Testar a mesma sequência de lançamentos com datas diferentes mostra por que o saldo final do mês, sozinho, não basta para planejar os pagamentos.',
    stack: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'Vite', 'Flyway', 'Cloudflare', 'Render', 'Neon'],
    features: ['Orçamento mensal a partir do salário líquido', 'Gastos recorrentes e metas de economia', 'Projeções de saldo para 30, 60 e 90 dias', 'Cartões, parcelas e faturas', 'Importação de extratos CSV e OFX com prévia'],
    shots: [
      { file: 'prumo-home', label: 'Visão geral', alt: 'Painel da Prumo com saldo disponível, orçamento do mês e últimos lançamentos' },
      { file: 'prumo-gastos', label: 'Gastos', alt: 'Categorias de gastos da Prumo organizadas por despesas fixas, dia a dia e compromissos' },
    ],
    demo: 'https://prumo.erickhatano.workers.dev/',
    role: 'Desenvolvimento do painel de orçamento, da API e das projeções de saldo.',
    note: 'A demonstração abre sem cadastro. Para testar os lançamentos, use apenas dados fictícios. O código está em repositório privado.',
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
    demo: 'https://discord-premium-staging.erickhatano.workers.dev/',
    accessLabel: 'Ver status do painel',
    accessNote: 'O acesso ao painel e o login estão em revisão.',
    note: 'Captura da versão local. A página pública informa o estado do painel.',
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
