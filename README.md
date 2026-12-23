# Erick Hatano

Portfólio de Erick Hatano em forma de área de trabalho retrô. A janela inicial apresenta o autor e os atalhos para GitHub, LinkedIn e WhatsApp. Os ícones abrem projetos, perfil, tecnologias, experiência, contato e Estúdio Digital.

## Navegação

- Clique em **Projetos** e escolha uma pasta para ver a captura e as tecnologias. **Acessar projeto** abre o site em outra aba. **Detalhes** abre o estudo de caso no portfólio. Para o bot do Discord, **Ver status do painel** abre o aviso de revisão. Também há visualizações em grade e lista.
- Arraste a barra de título no computador ou use os botões para minimizar, maximizar e fechar. Clique na janela minimizada na barra de tarefas para restaurá-la.
- Abra **Iniciar** ou use Ctrl + K ou Cmd + K para buscar projetos e tecnologias. A barra de tarefas também permite pausar a animação e trocar de tema.
- No celular, os atalhos ficam acima da janela e o conteúdo rola dentro dela. Sem JavaScript, as seções aparecem em sequência e os estudos de caso permanecem acessíveis.

[Produção](https://erick-hatano-portfolio.pages.dev/)

## Estúdio Digital

Abra `/#estudio` pelo atalho, pelo menu Iniciar ou pela busca. Escolha entre uma página de negócio, um portfólio e um catálogo. Experimente as marcas fictícias de cafeteria, arquitetura e fotografia, edite a chamada e selecione as seções. Os controles de tamanho simulam layouts adaptados ao espaço disponível. No celular, alterne entre **Personalizar** e **Prévia**.

**Salvar** grava uma configuração neste navegador. **Restaurar padrões** também redefine a cópia salva. **Exportar briefing** baixa um arquivo de texto. **Quero um site assim** preenche o formulário de contato para revisão. A demonstração funciona localmente e o envio depende do visitante.

[Imagens e licenças do Estúdio](docs/ESTUDIO-ASSETS.md)

## Executar

Use Node.js 24 LTS e npm.

```sh
npm ci
npm run dev
```

Abra http://localhost:5173. O build estático inclui páginas pré-renderizadas e respostas HTTP 404. Use o servidor local para conferir.

```sh
npm run build
node scripts/serve.mjs
```

O servidor de verificação usa http://127.0.0.1:4173. O build é gerado em `dist/`.

## Configurar

Copie `.env.example` para `.env.local` para alterar as opções públicas abaixo.

| Variável | Uso |
| --- | --- |
| `SITE_URL` | Origem HTTPS final, sem caminho. Gera URLs canônicas, Open Graph absoluto e sitemap. Em branco, a compilação usa `noindex` para homologação. |
| `VITE_CONTACT_EMAIL` | Endereço profissional opcional e público. Habilita cópia do e-mail e abertura do aplicativo de e-mail com o rascunho. |

Os links de WhatsApp, LinkedIn e GitHub ficam em `src/data/site.ts`. O formulário prepara um rascunho no navegador. O visitante pode abrir o WhatsApp com o texto preenchido, copiar a mensagem para o LinkedIn ou usar o aplicativo de e-mail quando configurado. Apenas o visitante confirma o envio.

## Verificar

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run test:lighthouse
```

Para usar o Chromium do sistema, defina `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. Para salvar capturas do Playwright, defina `EH_SCREENSHOTS` para um diretório. Os relatórios Lighthouse ficam em `test-results/lighthouse/` por padrão. Use `SITE_URL` no build de auditoria SEO.

- [Arquitetura, manutenção e deploy](docs/ARQUITETURA.md)
- [Auditoria, testes e evidências](docs/VALIDACAO.md)
