export const profile = {
  name: 'Erick Hatano',
  title: 'Erick Hatano | Desenvolvimento Full Stack',
  description: 'Sou Erick Hatano, estudante de TI e desenvolvedor Full Stack. Conheça meus projetos de aplicações web, APIs e automações e veja como entrar em contato.',
  github: 'https://github.com/Xit-coder',
  linkedin: 'https://www.linkedin.com/in/erick-hatano-106a593a5/',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || '',
  whatsapp: 'https://wa.me/5511993687839',
}
export const sections = [
  ['inicio', 'Início'], ['projetos', 'Projetos'], ['sobre', 'Sobre mim'],
  ['tecnologias', 'Tecnologias'], ['experiencia', 'Experiência'], ['contato', 'Contato'],
] as const
export const lab = [
  { name: 'Bot de Telegram', description: 'Automação de comandos e notificações em conversas.', status: 'Planejado' },
  { name: 'Dashboard financeiro', description: 'Visão de receitas, despesas e evolução do saldo.', status: 'Planejado' },
  { name: 'Gerenciamento de estoque', description: 'Controle de entradas, saídas e disponibilidade.', status: 'Planejado' },
] as const

export type Skill = [name: string, icon: string, applied: boolean]
export const skills: { title: string; items: Skill[] }[] = [
  { title: 'Front-end', items: [['HTML', 'html5', true], ['CSS', 'css', true], ['JavaScript', 'javascript', true], ['TypeScript', 'typescript', true], ['React', 'react', true]] },
  { title: 'Back-end', items: [['Java', 'openjdk', true], ['Spring Boot', 'springboot', true], ['Python', 'python', true], ['Node.js', 'nodedotjs', true], ['APIs REST', '', true]] },
  { title: 'Banco de dados', items: [['SQL', '', true], ['PostgreSQL', 'postgresql', true], ['Neon', 'neon', true], ['Firebase', 'firebase', false]] },
  { title: 'Infraestrutura', items: [['Cloudflare', 'cloudflare', true], ['Render', 'render', true], ['GitHub', 'github', true], ['Git', 'git', true], ['CI/CD', '', true]] },
  { title: 'Práticas', items: [['Inteligência artificial', '', false], ['Automações', '', true], ['Integrações MCP', 'modelcontextprotocol', false], ['Engenharia de software', '', true]] },
]
