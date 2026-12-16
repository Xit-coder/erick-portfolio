# Validação do portfólio

Execute os comandos do README para verificar a versão atual. Os testes do Playwright usam o site pré-renderizado de `dist/`. Gere o build novamente após editar o código.

- A página inicial deve abrir sem sobreposição, respeitar movimento reduzido e permitir pausar a cena. A introdução opcional pode ser pulada.
- Arraste, maximize, minimize e restaure a janela. Confira o foco no menu Iniciar e o fechamento com Escape.
- Alterne entre pastas, grade e lista, combine os filtros, limpe a seleção e confira as capturas nos cinco estudos de caso.
- Teste os links de contato e o texto do rascunho no parâmetro `text` do WhatsApp. Nenhum teste envia mensagens.
- Verifique a navegação por teclado, a versão sem JavaScript e as duas opções de tema. Os testes incluem o axe e larguras de 320 a 2560 px.
- Use `SITE_URL` no build da auditoria de SEO. A pontuação do Lighthouse depende do dispositivo, da rede e da carga durante o teste.

## Histórico da versão violeta

O build de produção gera HTML para a página inicial, cinco estudos de caso e a página de erro. Os testes foram executados no Chromium com o build pré-renderizado.

- `npm ci`, `npm run typecheck`, `npm test`, `npm run build` e `npx playwright install chromium`.
- Quatro testes unitários e 26 cenários Playwright. Incluem reprodução automática e manual da abertura, pular, Escape, movimento reduzido, falha no GSAP, rotação de seis segundos, os cinco banners, gesto de toque real no Chromium e controles por teclado.
- Layout e navegação testados em 320, 360, 390, 768, 1024, 1366, 1920 e 2560 px. Os testes verificam ausência de rolagem horizontal na home e num estudo de caso em cada largura.
- O axe verificou os temas claro e escuro, busca e um estudo de caso. A suíte também verificou hidratação, imagens, filtros, galeria, rascunho de contato, cache e falha do GitHub e HTTP 404.
- GitHub, LinkedIn e as demonstrações públicas de LinkFlow, CodeAtlas e Colombia Unveiled foram checados separadamente por HTTP.

### Lighthouse

O build auditado incluiu `SITE_URL` para medir SEO na configuração de produção, com Chromium em movimento reduzido.

| Perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Celular | 96 | 100 | 100 | 100 | 2,4 s | 0,001 | 140 ms |
| Desktop | 100 | 100 | 100 | 100 | 0,2 s | 0,001 | 0 ms |

### Evidências

- [Quatro cenas da abertura](evidencias/violeta-abertura.webp)
- [Página inicial no desktop e no celular, estudo de caso no tema claro e 404](evidencias/violeta-layouts.webp)
- [Banners de LinkFlow, CodeAtlas, Bot Discord Premium e Colombia Unveiled](evidencias/violeta-banners.webp)
- [Auditoria visual e aplicação da Unslop](VIOLET-REDESIGN.md)
