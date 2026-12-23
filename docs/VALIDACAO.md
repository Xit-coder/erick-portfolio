# Validação do portfólio

Execute os comandos do README para verificar a versão atual. Os testes do Playwright usam o site pré-renderizado de `dist/`. Gere o build novamente após editar o código.

- A página inicial deve abrir sem sobreposição, respeitar movimento reduzido e permitir pausar a cena. A introdução opcional pode ser pulada.
- Arraste, maximize, minimize e restaure a janela. Confira o foco no menu Iniciar e o fechamento com Escape.
- Alterne entre pastas, grade e lista, combine os filtros, limpe a seleção e confira as capturas nos seis estudos de caso.
- Teste os links de contato e o texto do rascunho no parâmetro `text` do WhatsApp. Nenhum teste envia mensagens.
- Verifique a navegação por teclado, a versão sem JavaScript e as duas opções de tema. Os testes incluem o axe e larguras de 320 a 2560 px.
- Use `SITE_URL` no build da auditoria de SEO. A pontuação do Lighthouse depende do dispositivo, da rede e da carga durante o teste.

## Atualização da experiência

A referência em produção na captura era a revisão `72dcdc9`, da branch `feat/portfolio-interativo`. Os arquivos principais de JS e CSS do build original coincidiam byte a byte com os da publicação. A revisão foi comparada em Chromium com as mesmas dimensões, 1366 × 850 e 360 × 800. A emulação de toque e as verificações do axe complementam a navegação por teclado. Os testes foram feitos em Linux, sem aparelho físico.

O manifesto `tests/original-projects.json` registra os seis estudos e os links da base. O teste confere rotas, títulos, ordem da narrativa, imagens decodificadas e o SHA-256 conjunto das 13 capturas e 13 miniaturas. O sitemap é verificado quando o build habilita indexação. Os links de saída são conferidos sem abrir o WhatsApp ou enviar mensagens.

### Regressões verificadas

| Ação | Resultado esperado |
| --- | --- |
| Mudar de pasta e abrir Detalhes | A captura e os dois links seguem o projeto selecionado. |
| Rolar com a captura aparecendo e pausar | A máscara acompanha a entrada, desaparece com a pausa e não impede a leitura. |
| Editar o Estúdio, visitar um estudo e voltar pelo histórico | A edição sobrevive à navegação, sem gravação automática no navegador. |
| Usar Pular para o conteúdo | A janela em uso permanece selecionada. Com ela minimizada, o foco vai para restaurar. |
| Escolher um item do catálogo e maximizar | O detalhe permanece visível. Se o visitante rolar para outra seção, a restauração respeita a nova posição. |
| Alterar cores, tema, texto, seções, segmento e tipo | A prévia responde sem mudar a identidade da área de trabalho. Cada campo tem um rótulo associado. |
| Salvar, recarregar e restaurar | A gravação permanece após recarregar. A restauração redefine os padrões. |
| Exportar e pedir um site assim | O arquivo de texto coincide com o rascunho editável. O contato aguarda decisão do visitante. |

### Suítes e medições locais

As duas versões passaram em `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e` e `npm run test:lighthouse`. A base tinha 4 testes unitários e 27 cenários de navegador. A versão atual passou nos 7 testes unitários e nos 40 cenários de navegador.

A auditoria usou a página inicial do build estático, Chromium com movimento reduzido e `SITE_URL` definido para conferir SEO. A rodada inicial compara a medição de referência com o build final. Na confirmação, o mesmo ambiente reavaliou os dois builds em sequência, sem outros testes concorrentes.

| Rodada | Perfil | Versão | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Inicial | Celular | Original | 99 | 100 | 100 | 100 | 2,2 s | 0,001 | 40 ms |
| Inicial | Celular | Atual | 97 | 100 | 100 | 100 | 2,3 s | 0,001 | 130 ms |
| Inicial | Desktop | Original | 100 | 100 | 100 | 100 | 0,2 s | 0,001 | 0 ms |
| Inicial | Desktop | Atual | 100 | 100 | 100 | 100 | 0,3 s | 0 | 0 ms |
| Confirmação | Celular | Original | 98 | 100 | 100 | 100 | 2,2 s | 0,001 | 100 ms |
| Confirmação | Celular | Atual | 98 | 100 | 100 | 100 | 2,4 s | 0,001 | 90 ms |
| Confirmação | Desktop | Original | 100 | 100 | 100 | 100 | 0,3 s | 0,001 | 0 ms |
| Confirmação | Desktop | Atual | 100 | 100 | 100 | 100 | 0,2 s | 0 | 0 ms |

Na primeira comparação, o índice de velocidade da máquina reportado pelo Lighthouse variou de 2840,5 para 2129. Antes do ajuste de carregamento, a candidata obteve 97 no celular e transferiu 338.629 bytes. A atualização adia a captura da VÉRTA enquanto a janela está fechada e prioriza o papel de parede. O total da tela inicial caiu de 333.988 bytes na versão original para 258.716 na atual, uma redução de 22,5%. O JS inicial em gzip passou de 108,22 para 111,37 kB. O Estúdio carrega à parte, com 6,73 kB de JS e 4,15 kB de CSS comprimidos. As imagens do simulador ficam fora da carga inicial.

O teste de interações repetiu três vezes uma sequência de 12 ações por tamanho, incluindo pastas, modos de exibição, janela e tema. A mediana da maior duração por sequência, medida pela API Event Timing, passou de 64 para 48 ms no desktop e de 40 para 64 ms no toque emulado. Esses números são medições de laboratório. O INP de campo depende de dados de visitantes reais.

### Destinos externos

As URLs dos seis projetos foram preservadas. LinkFlow, Forja Dev, Prumo, Bot Discord Premium e Colombia Unveiled responderam com HTTP 200. O destino do Discord exibe o aviso de revisão previsto. A homologação da VÉRTA não respondeu a tempo nas tentativas de 35 e 110 segundos. A rota local, a imagem e o link da VÉRTA passaram nas verificações.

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
