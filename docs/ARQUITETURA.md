# Arquitetura e manutenção

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `src/App.tsx` | Rotas, tema, sessão de introdução e ferramentas globais. |
| `src/pages/` | Página inicial, estudos de caso e erro 404. |
| `src/components/` | Cabeçalho, galeria, formulário, carrossel, menu de comandos, identidade e atividade do GitHub. |
| `src/data/` | Perfil, projetos, tecnologias, DevLab e metadados. |
| `src/lib/` | Navegação, animações, busca, armazenamento e GitHub. |
| `public/` | Fontes e licenças, mídias locais, favicon e cabeçalhos de cache. |
| `scripts/` | Pré-renderização, servidor de teste, ícones e auditoria Lighthouse. |
| `tests/` | Testes unitários, navegador e acessibilidade automatizada. |

React e TypeScript operam sobre rotas do React Router. O Vite gera os arquivos para navegador e um módulo usado apenas durante a pré-renderização. `scripts/prerender.mjs` gera HTML para a página inicial, os estudos de caso e a página de erro. Esse HTML é entregue com títulos, descrições e conteúdo para leitura e indexação. A hidratação ativa as interações. O Cloudflare Pages serve apenas arquivos estáticos.

Plus Jakarta Sans e IBM Plex Sans dão a voz editorial à interface. JetBrains Mono acompanha os fragmentos de código da abertura. As fontes e capturas WebP são locais. As cores, o cabeçalho e os controles compartilhados ficam em `layout.css`. A vitrine e a abertura têm folhas de estilo próprias. Simple Icons e Devicon fornecem as marcas das tecnologias, e Lucide fornece os ícones de interface. [Devicon](https://github.com/devicons/devicon)

## Animação e ferramentas

`Intro.tsx` usa uma timeline GSAP de 5,4 segundos. Fragmentos de código dão origem à marca EH, doze tecnologias convergem, a onda violeta dispersa os elementos e o nome passa para a posição do título quando a apresentação está visível no navegador. As posições são calculadas fora das atualizações por frame. O módulo GSAP é importado sob demanda. O diálogo nativo oferece Pular introdução e aceita Escape. O watchdog libera a página se a reprodução automática falhar.

A introdução roda uma vez por sessão na página inicial. Os links diretos para estudos de caso e seções abrem o conteúdo. Com movimento reduzido, a página abre direto, a reprodução sob demanda exibe um quadro estático e o carrossel começa pausado. O botão Ver introdução, as configurações, a busca e o rodapé permitem rever a abertura.

`HeroCarousel.tsx` roda a cada seis segundos quando está em vista. A pessoa pode pausar, avançar, voltar, escolher um projeto pelo índice, usar as setas ou deslizar pelo banner. Interações suspendem a rotação e os controles preservam o foco de teclado. A lista de projetos serve de alternativa direta aos estudos. `navigation.ts` usa Intersection Observer e Web Animations para as transições durante a rolagem.

O menu de busca encontra projetos, tecnologias e ações como tema e reprodução da abertura. Aceita Ctrl + K ou Cmd + K, setas, Enter e Escape.

## Atualizar o conteúdo

- **Perfil e contatos**. Edite `src/data/site.ts`. Para publicar um endereço de e-mail, configure `VITE_CONTACT_EMAIL`. O formulário usa somente estado local durante a preparação e confirma a cópia separadamente do envio.
- **Projetos**. Adicione um objeto em `src/data/projects.ts`. Use um `slug` único e estável, uma categoria, status, stack e capturas verificadas. A vitrine, os filtros, o menu de comandos, a rota e o sitemap derivam desses dados. A vitrine usa a primeira captura por padrão. Defina `featureShot` com o campo `file` de uma captura do próprio projeto para mudar a capa. O estudo de caso mantém a ordem da galeria.
- **Imagens**. Coloque capturas reais em `public/media/`, em WebP, com nome sem extensão no campo `file`, descrição alternativa e rótulo. Use 1200 px de largura para a captura e gere uma versão de 640 px com o sufixo `-thumb`. Exclua dados pessoais e do ambiente de produção.
- **Tecnologias e DevLab**. Edite as listas em `src/data/site.ts`. Marque evidência de uso em projetos em `skills` e mantenha o status de cada item do DevLab atualizado. O LinkFlow saiu do DevLab depois de ter implementação e demo verificadas.
- **GitHub**. `src/lib/github.ts` consulta a API pública com timeout de 4,5 segundos, cache local de 30 minutos e pausa para HTTP 403/429. Em falha, usa a última resposta em cache ou o link para o perfil. A seção apresenta repositórios públicos, linguagem principal e data do último push.

## Homologação e publicação

O projeto Pages `erick-hatano-portfolio` usa `main` como branch de produção. A branch `feat/portfolio-violet-experience` recebe os previews. A CI verifica o build e gera artefatos. A publicação direta pelo conector autorizado do Cloudflare permite publicar mesmo quando o GitHub Actions está sem credenciais de deploy.

1. Execute as verificações descritas no README. Gere o build de homologação com `SITE_URL=`.
2. Envie `dist/` como preview no projeto existente e verifique a abertura, os cinco estudos de caso e o HTTP 404 na URL gerada.
3. Integre a versão validada à `main` e gere o build com `SITE_URL=https://erick-hatano-portfolio.pages.dev`. Publique no mesmo projeto pela branch `main`.
4. Confira a URL pública, a rota de um estudo acessada diretamente, o sitemap e os cabeçalhos. As páginas de homologação usam `noindex`.

O contato produz um rascunho para envio pelo visitante. Um endereço profissional pode ser habilitado com `VITE_CONTACT_EMAIL`.
