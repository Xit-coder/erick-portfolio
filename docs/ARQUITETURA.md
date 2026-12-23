# Arquitetura e manutenção

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `src/App.tsx` | Rotas, tema, introdução opcional e ferramentas globais. |
| `src/pages/` | Página inicial, estudos de caso e erro 404. |
| `src/components/` | Área de trabalho, galeria, formulário, cena em pixel art, menu de comandos e atividade do GitHub. |
| `src/studio/` | Configuração, simulador de sites e geração de briefing em texto. |
| `src/data/` | Perfil, projetos, tecnologias, DevLab e metadados. |
| `src/lib/` | Navegação, animações, busca, armazenamento e GitHub. |
| `public/` | Fontes e licenças, mídias locais, favicon e cabeçalhos de cache. |
| `scripts/` | Pré-renderização, servidor de teste, ícones e auditoria Lighthouse. |
| `tests/` | Testes unitários, navegador e acessibilidade automatizada. |

React e TypeScript operam sobre rotas do React Router. O Vite gera os arquivos para navegador e um módulo usado apenas durante a pré-renderização. `scripts/prerender.mjs` gera HTML para a página inicial, os estudos de caso e a página de erro. Esse HTML é entregue com títulos, descrições e conteúdo para leitura e indexação. A hidratação ativa as interações. O Cloudflare Pages serve apenas arquivos estáticos.

Pixelify Sans identifica as janelas e os títulos. JetBrains Mono aparece nos menus, IBM Plex Sans nos parágrafos e Plus Jakarta Sans nos subtítulos. As fontes, suas licenças e as capturas estão em `public/`. Os ícones da área de trabalho são SVGs locais em `PixelIcon.tsx`. Simple Icons e Devicon fornecem as marcas das tecnologias, e Lucide fornece os ícones dos controles.

## Janelas e movimento

`Desktop.tsx` coordena uma janela por vez, o menu Iniciar, a barra de tarefas e o relógio local. A seção ativa acompanha o fragmento da URL, inclusive links para tecnologias específicas. Os estudos têm rotas próprias. A janela pode ser arrastada em telas maiores, com limites definidos pela área disponível. `desktop.css` inclui a apresentação linear para navegadores sem JavaScript.

`NightScene.tsx` sobrepõe estrelas em SVG à paisagem em pixels de `public/media/hatano.png`. A preferência de movimento reduzido inicia a cena pausada. O botão na barra de tarefas controla a cena e a animação do monitor.

A introdução em tela cheia é opcional. A barra de tarefas, as configurações e a busca abrem `Intro.tsx`, que carrega GSAP sob demanda. É possível pular com o botão ou com Escape. Em movimento reduzido, a introdução exibe um quadro estático.

`ProjectList.tsx` compartilha os filtros de categoria, tecnologia e status entre pastas, grade e lista. `navigation.ts` gerencia as âncoras e o foco. `motion.tsx` observa a entrada das capturas na própria área de rolagem e controla uma máscara por CSS. O conteúdo é legível por padrão. A pausa global, o movimento reduzido e a visibilidade da aba controlam as animações. A janela usa Web Animations para abrir, minimizar e restaurar. A galeria ampliada importa GSAP sob demanda.

O menu de busca encontra projetos, tecnologias e ações como tema e reprodução da abertura. Aceita Ctrl + K ou Cmd + K, setas, Enter e Escape.

## Estúdio Digital

`Home.tsx` importa o Estúdio na primeira visita a `/#estudio`. As configurações usam listas de valores permitidos e limites de texto em `config.ts`. `Preview.tsx` renderiza o texto via React e usa somente imagens locais licenciadas. As variáveis de cor, as fontes e as regras responsivas ficam restritas à prévia. A navegação entre suas seções move o foco e a rolagem interna sem alterar o histórico do portfólio.

O botão Salvar grava `eh-studio-v1` em `localStorage`. Se o armazenamento estiver indisponível, a interface avisa e o briefing continua disponível para download. A função `brief` gera o mesmo texto usado no arquivo e no contato. O formulário permite editar o rascunho antes de abrir o canal escolhido. O simulador dispensa contas, backend e publicação. Consulte [as fontes das imagens](ESTUDIO-ASSETS.md).

## Atualizar o conteúdo

- **Perfil e contatos**. Edite os links públicos em `src/data/site.ts` e a apresentação em `src/components/Profile.tsx`. Para publicar um endereço de e-mail, configure `VITE_CONTACT_EMAIL`. O formulário usa somente estado local durante a preparação e confirma a cópia separadamente do envio.
- **Projetos**. Adicione um objeto em `src/data/projects.ts`. Use um `slug` único e estável, uma categoria, status, stack e capturas verificadas. A vitrine, os filtros, o menu de comandos, a rota e o sitemap derivam desses dados. A vitrine usa a primeira captura por padrão. O estudo de caso mantém a ordem da galeria.
- **Imagens**. Coloque capturas reais em `public/media/`, em WebP, com nome sem extensão no campo `file`, descrição alternativa e rótulo. Use 1200 px de largura para a captura e gere uma versão de 640 px com o sufixo `-thumb`. Exclua dados pessoais e do ambiente de produção.
- **Tecnologias e DevLab**. Edite as listas em `src/data/site.ts`. Marque evidência de uso em projetos em `skills` e mantenha o status de cada item do DevLab atualizado. O LinkFlow saiu do DevLab depois de ter implementação e demo verificadas.
- **GitHub**. `src/lib/github.ts` consulta a API pública com timeout de 4,5 segundos, cache local de 30 minutos e pausa para HTTP 403/429. Em falha, usa a última resposta em cache ou o link para o perfil. A seção apresenta repositórios públicos, linguagem principal e data do último push.

## Homologação e publicação

O projeto Pages `erick-hatano-portfolio` usa `main` como branch de produção. O fluxo legado `validate-violet.yml` só roda automaticamente na branch `feat/portfolio-violet-experience`.

1. Execute as verificações descritas no README. Gere o build de homologação com `SITE_URL=`.
2. Envie `dist/` como preview no projeto existente e verifique a abertura, os seis estudos de caso e o HTTP 404 na URL gerada.
3. Integre a versão validada à `main` e gere o build com `SITE_URL=https://erick-hatano-portfolio.pages.dev`. Publique no mesmo projeto pela branch `main`.
4. Confira a URL pública, a rota de um estudo acessada diretamente, o sitemap e os cabeçalhos. As páginas de homologação usam `noindex`.

O contato produz um rascunho para envio pelo visitante. Um endereço profissional pode ser habilitado com `VITE_CONTACT_EMAIL`.
