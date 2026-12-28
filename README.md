# trvzera. — Meu espaço pessoal

Site estático, em uma única página, com redes sociais, portfólio, setup, apresentação pessoal e gostos. HTML, CSS e JavaScript, com arquivos compactados já incluídos no projeto e sem dependências de servidor.

A identidade exibida é **trvzera.**, incluindo apresentação, metadados e rodapé. O endereço do portfólio aponta para giovannitrivellato.com.br.

## Abrir localmente

Use o Live Server do editor ou rode `python3 tools/serve.py` na raiz. Abra `http://127.0.0.1:8088`. O servidor incluído aceita as requisições simultâneas de imagens feitas pelo Lighthouse, evitando resets da fila pequena do servidor padrão do Python.

Para editar CSS ou JavaScript, instale as ferramentas uma vez com `npm ci` e execute `npm run build` após as alterações. O build gera `css/site.min.css`, `js/main.min.js` e os módulos `.min.js`, além de atualizar o pequeno inicializador de tema embutido no HTML. O conteúdo de `index.html` continua editável diretamente. Os arquivos de origem permanecem legíveis.

## Editar conteúdo

- `index.html`: links, textos, tier lists, playlists e setup.
- `css/design.css`: tipografia SF Pro Display, cores, navegação e acessibilidade.
- `css/index.css`: disposição e espaçamento das seções.
- `js/main.js`: tema, blur ligado à rolagem, progresso da leitura, menu de preferências e transição das abas.
- `js/components/lottie-controller.js`: player compartilhado, cache dos JSONs e interações dos ícones.
- `js/components/photo-viewer.js`: visualização da foto completa do setup em um diálogo modal.
- `js/vendor/`: player SVG local `lottie-web` 5.12.2 e sua licença MIT.
- `js/transition-init.js`: aplica o tema salvo antes da primeira renderização.
- `tools/build.mjs`: compacta CSS/JS com esbuild, sem incluir o player Lottie no carregamento inicial.
- `tools/optimize-images.mjs`: gera imagens responsivas WebP e ícones a partir dos originais.
- `tools/optimize-fonts.py`: gera as fontes WOFF2 com os caracteres latinos utilizados no site.

`about.html` redireciona para a apresentação. A rota `/produtos/` redireciona para a home enquanto o catálogo está pausado. A cópia local em `.catalogo-privado/` fica ignorada pelo Git e fora do build de publicação. Versões previamente enviadas continuam no histórico do Git, e o deploy preserva os arquivos antigos que já existam na hospedagem.

O setup aparece logo depois das redes sociais. A seção reúne PC, MacBook, PS5, iPhone, monitores, periféricos e as peças do pegboard.

## Publicação na HostGator

`npm ci` e `npm run build` geram `public/`, com a home, os redirecionamentos e seus recursos. A pasta é recriada a cada build. Fontes e fotos originais, dados internos, relatórios, scripts de manutenção e dependências ficam fora da publicação.

No cPanel, confira a raiz de `trvzera.com.br` em **Domínios**. Em **Contas FTP**, crie uma conta separada, como `deploy`, para o domínio `trvzera.com.br`. Ajuste **Diretório** para a raiz indicada em Domínios, como `public_html` se esse for o caminho exibido. Evite a subpasta sugerida automaticamente para o novo usuário. O guia da HostGator mostra como limitar o acesso ao diretório desejado. [Criar conta FTP no cPanel](https://suporte.hostgator.com.br/hc/pt-br/articles/30808120096403-Como-criar-uma-conta-FTP-no-cPanel)

No repositório do GitHub, entre em **Settings → Secrets and variables → Actions → Secrets** e adicione os seguintes Secrets.

| Secret | Valor |
| --- | --- |
| `HOSTGATOR_HOST` | Nome do servidor FTP indicado no cPanel, sem protocolo, porta ou caminho. Use o nome coberto pelo certificado TLS. |
| `HOSTGATOR_USER` | Login completo da conta FTP separada, como `deploy@trvzera.com.br`. |
| `HOSTGATOR_PASSWORD` | Senha da conta FTP separada. |

Em **Variables**, deixe `HOSTGATOR_AUTO_DEPLOY` ausente ou com valor `false` na configuração inicial. Com o workflow na `main`, abra **Actions → Publicar trvzera.com.br na HostGator → Run workflow**, selecione `main` e deixe **publicar** desmarcado. A simulação usa as credenciais para listar o que seria enviado por FTPS explícito na porta 21. Confira o log e, para publicar, execute novamente com **publicar** marcado. Defina a variável como `true` para publicar em cada push na `main`. [Execução manual no GitHub Actions](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

O workflow atualiza os arquivos de mesmo nome na raiz da conta FTP e mantém os demais arquivos do servidor. A conexão exige TLS e valida o certificado e o nome do servidor. [Guia de FTPS explícito da HostGator](https://www.hostgator.com/help/article/secure-ftp-sftp-and-ftps)

## Tier lists

Os rankings S+, S e A refletem as classificações escolhidas por trvzera. São 15 jogos e 8 animes/mangás, em ordem alfabética dentro de cada tier. Cada `article.tier-entry` é um card estático com a capa, o nome e o ano de lançamento (jogos) ou os gêneros (animes/mangás). Edite esses campos em `index.html` e mova a entrada para a `tier-row` desejada para alterar o ranking. Jogos e animes/mangás são separados por abas que também funcionam com as setas do teclado, Home e End. A troca anima a altura do bloco por 360 ms e a entrada da lista por 320 ms, com blur leve e deslocamento. Trocas rápidas cancelam a transição anterior; movimento reduzido mostra a nova lista imediatamente. Sem JavaScript, ambas as listas ficam visíveis.

A barra de progresso usa a altura da maior lista como referência comum. A diferença de altura é distribuída ao percorrer a seção; um ponto de referência preserva o percentual no instante da troca, inclusive durante a animação. A barra continua chegando a 0% no início e 100% no fim da página, sem reservar uma área vazia sob a lista mais curta.


Os jogos exibem apenas o ano de lançamento (`AAAA`). A data completa permanece no atributo `datetime` de cada `<time>`, no formato ISO `AAAA-MM-DD`. Usam a estreia oficial da edição do jogo; em títulos episódicos, a data do primeiro capítulo. [Resident Evil 2](https://blog.playstation.com/2018/06/11/resident-evil-2-remake-comes-to-playstation-4-january-25-2019/) corresponde ao remake de 2019, e [Pokémon FireRed](https://www.pokemon.co.jp/game/gba/fl/) usa a estreia japonesa de 2004. Detroit e Ghost of Tsushima usam a estreia original no PS4. A classe `tier-item-meta` mantém a apresentação dos anos e dos gêneros, com rótulos próprios para leitores de tela. Os gêneros são uma seleção resumida das categorias das editoras e distribuidoras, como [VIZ](https://www.viz.com/chainsaw-man) e [Crunchyroll](https://www.crunchyroll.com/pt-br/series/G4PH0WEKE/blue-lock).

As duas playlists estão em `music-section`, com links diretos para o Apple Music.

## Fotos

- `img/giovanni1.jpeg`: perfil, com um recorte ampliado dentro do avatar quadrado.
- `img/giovanni2.jpeg`: foto pessoal na seção sobre mim, em 4:5.
- `img/setup-atual.jpg`: foto principal do setup, com a mesa, os monitores e o PS5.
- `img/setup-pegboard.jpg`: detalhe das figuras e dos controles, ao lado da lista de decoração.
- `img/setup.jpeg`: foto anterior, disponível em uma miniatura abaixo da foto atual.
- `img/Frieren-2.jpg`: detalhe visual ao lado da introdução das tier lists, com tamanho menor no celular.

Os arquivos de `img/`, `jogos_img/`, `animes_img/` e `musicas_img/` são os originais. O site carrega as versões menores de `assets/images/`, com `srcset` para escolher a resolução adequada à tela. Após substituir uma foto ou capa, execute `npm run images` e `npm run build`.

Cada foto do setup abre no mesmo `<dialog>` nativo, com a imagem inteira ajustada à tela. A versão completa carrega ao abrir o diálogo. A rolagem do fundo fica bloqueada e o foco volta para o link da foto após fechar pelo botão, por Escape ou pelo clique no fundo. As transições de 220 ms respeitam a preferência de movimento. Sem JavaScript ou suporte ao diálogo, o link abre diretamente a imagem.

## Diretrizes de design

Cores e fontes baseadas no [portfólio do trvzera.](https://giovannitrivellato.com.br): fundo `#ecebef`, texto `#1c1c1e`, azul `#0267ff` e SF Pro Display nos arquivos de fonte já presentes no projeto. Links pequenos sobre o fundo cinza usam a variante `#005ce6` para manter contraste acima de 4,5:1.

Princípios das Human Interface Guidelines aplicados ao contexto web:

- [Layout](https://developer.apple.com/design/human-interface-guidelines/layout): hierarquia, alinhamento, margens e adaptação ao tamanho da tela.
- [Typography](https://developer.apple.com/design/human-interface-guidelines/typography): escala clara de títulos, texto legível e tamanhos relativos em `rem`.
- [Motion](https://developer.apple.com/design/human-interface-guidelines/motion): blur, deslocamento e uma escala discreta acompanham a rolagem nas bordas da tela. A área central de leitura permanece nítida. A foto de perfil tem um deslocamento suave de até 18 px ao rolar. O header permanece no topo com uma linha de progresso e indicação da seção atual. A rolagem continua nativa.
- [UI Design Dos and Don’ts](https://developer.apple.com/design/tips/): áreas de interação de pelo menos 44 × 44 px, espaçamento e contraste.

O tema acompanha o sistema até que uma escolha seja salva. O menu hambúrguer é um botão circular de 56 px, fixo no canto inferior direito e afastado das áreas seguras da tela. Ele está fora do header, para que os filtros de vidro da barra não alterem sua posição fixa. O painel abre para cima, com os controles de tema e animações; no celular, também recebe os links de navegação. O menu fecha ao clicar fora, selecionar uma seção ou pressionar Escape. As animações respeitam `prefers-reduced-motion`, com o controle bloqueado quando a preferência do sistema está ativa. As escolhas de tema e movimento são salvas localmente. O conteúdo permanece visível sem JavaScript. Navegação por teclado, link para pular ao conteúdo, preferência de contraste e redução de transparência também são contemplados.

Setup, músicas, tier list, cards de títulos e botões das redes usam superfícies de vidro: fundo translúcido, gradiente de luz, borda fina, brilho interno e sombra suave. `backdrop-filter` desfoca o fundo em 24 px; os cards internos de jogos e animes usam 12 px. Texto e capas mantêm a nitidez. A preferência de reduzir transparência ou aumentar contraste usa superfícies sólidas. Sem suporte a `backdrop-filter`, o fundo sólido permanece como fallback.

## Como as animações funcionam hoje

- **Hover e foco:** os links não exibem sublinhados nem linhas de pseudo-elementos. As transições de cor, fundo, borda e sombra usam 300 ms, com as propriedades declaradas no estado base para suavizar tanto a entrada quanto a saída. Os botões das redes sociais usam `ease`; o ícone sobe 3 px e cresce 4%, e o toque comprime a escala para 94%. As setas ficam em espaços fixos `.link-motion-icon`, com o Lottie dentro de `.lottie-stage`, sem deslocamento extra de CSS no hover ou foco. Nenhum card estático simula ser um botão.
- **Voltar ao topo:** botão de vidro no canto inferior esquerdo, seguindo o portfólio. Aparece após rolar 65% da altura da tela; no celular, fica só com a seta. A entrada, saída e hover têm transição. Enquanto está oculto, não recebe foco ou cliques. O retorno usa a âncora `#inicio`, com rolagem suave quando as animações estão habilitadas.
- **Blur no scroll:** `requestAnimationFrame` atualiza os elementos `data-reveal` conforme a posição real na tela. Ao entrar pelos 30% inferiores, eles passam de até 12 px de blur, 44 px de deslocamento e escala 0,975 para o tamanho natural e nitidez total; no celular, os limites são 8 px e 32 px. A opacidade permanece em 100% para preservar o contraste do texto, inclusive no tema escuro. Ao sair pelo topo, o blur retorna de forma mais discreta. O efeito funciona ao descer e subir, quantas vezes você rolar, sem um temporizador que termine antes de o conteúdo aparecer. Uma curva `smoothstep` suaviza as duas extremidades. A área central permanece nítida; o foco por teclado mantém o bloco legível até ele sair da tela. Fora da tela ou em repouso na área de leitura, filtros e transformações são removidos. As medidas descontam o próprio movimento para evitar oscilações e são lidas em lote antes de atualizar estilos. Sem JavaScript, todos os elementos continuam visíveis.
- **Vidro do header:** `backdrop-filter: blur(20px)` desfoca o conteúdo atrás da barra. A preferência de reduzir transparência usa um fundo sólido.
- **Painel flutuante:** o estado `data-open` controla transições CSS de opacidade e blur (220 ms) e deslocamento/escala (320 ms), a partir do canto inferior direito. Abrir ou fechar novamente no meio da transição inverte o movimento a partir da posição atual. Ao fechar, `inert` e `aria-hidden` bloqueiam a interação imediatamente; a visibilidade é removida depois da saída. O painel respeita a altura disponível e permite rolagem interna em telas baixas.
- **Movimento reduzido:** a preferência do sistema e o controle no menu desativam o blur, o deslocamento da foto, as transições e os Lotties. As especificações do setup permanecem visíveis.

## Lotties aplicados

O controlador adapta a lógica do portfólio aos três arquivos locais:

| Arquivo | Aplicação | Interação |
| --- | --- | --- |
| `hamburger.json` | `#menu-toggle`, preservando o rótulo do botão | Tocar ao abrir e voltar ao fechar |
| `arrow.json` | `.link-motion-icon` nos links | Avançar no hover/foco, voltar ao sair |
| `toggle.json` | `#motion-toggle`, dentro do menu | Anima ao ligar; azul quando ligado e cinza estático ao desativar |

O módulo Lottie só é solicitado na primeira interação por ponteiro ou teclado. A biblioteca local é carregada uma única vez quando as animações estão habilitadas; os controles e seus fallbacks funcionam imediatamente. Cada JSON é buscado uma vez e clonado para criar instâncias SVG independentes, com `loop: false`, `autoplay: false` e velocidade 1,5. As setas avançam no hover/foco por teclado e voltam somente quando ambos terminam, continuando do frame atual. Toque não ativa um hover permanente. Os SVGs de seta e menu herdam a cor do controle, inclusive no tema escuro; a seta é orientada para baixo, para cima ou na diagonal conforme o link.

O arquivo atual `arrow.json` tem caminhos de seta para a direita com rotação de −45°, apontando para cima à direita. O atributo `data-arrow-direction` informa o destino exato: `down` gira +135°, `up` gira −45° e `up-right` mantém 0°. A rotação fica em `.lottie-stage` e permanece constante durante o hover; os fallbacks usam ↓, ↑ e ↗ respectivamente. CSS também define os outros cinco sentidos para reutilizar o mesmo arquivo.

O evento `DOMLoaded` marca o ícone com `data-animation-ready` e revela o SVG; antes disso, ou em caso de falha, o fallback HTML/SVG/CSS continua visível. Desativar movimento destrói as instâncias imediatamente; reativar as recria com os arquivos em cache. Em segundo plano, a reprodução é pausada. `pagehide` destrói as instâncias, e `pageshow` permite recriá-las ao voltar pelo histórico. O player cuida dos ícones; o blur da rolagem permanece independente. Referência: [API oficial do lottie-web](https://github.com/airbnb/lottie-web/wiki/Usage).

O futuro Lottie de tema pode ocupar `.theme-motion-icon` no botão `#theme-toggle`. Os ícones atuais de sol e lua indicam o tema selecionado até esse arquivo ser fornecido.

## Lighthouse

Auditoria local de 07/10/2026, com Lighthouse 13.5.0 e Chrome 154 headless. Foram usados o perfil mobile padrão e `--preset=desktop`, com o throttling simulado padrão de cada perfil, sem excluir auditorias. Uma segunda execução mobile confirmou as notas.

| Categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Desempenho | 100 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| Agentic Browsing | 100 | 100 |

Relatórios completos: [mobile](reports/lighthouse/mobile.html) e [desktop](reports/lighthouse/desktop.html). Os JSONs correspondentes estão na mesma pasta. O LCP medido foi 1,7 s no mobile e 0,4 s no desktop; ambos tiveram TBT de 0 ms, CLS de 0 e nenhum erro de console.

As melhorias incluem imagens WebP responsivas, foto completa do setup carregada ao abrir, fontes SF Pro em WOFF2 com os caracteres utilizados, CSS em um único arquivo compacto, JavaScript compactado e Lotties carregados na primeira interação. A paleta, tipografia, vidro e blur de rolagem são preservados; o scroll mantém opacidade total para não reduzir o contraste do texto.

Para repetir, inicie `python3 tools/serve.py` e execute em outro terminal:

```sh
npx lighthouse@13.5.0 http://127.0.0.1:8088/ --chrome-flags="--headless" --output=html --output-path=/tmp/trvzera-mobile.html
npx lighthouse@13.5.0 http://127.0.0.1:8088/ --preset=desktop --chrome-flags="--headless" --output=html --output-path=/tmp/trvzera-desktop.html
```

As notas descrevem esta medição local. A hospedagem, a versão do navegador e as condições da execução podem alterar os resultados. O servidor local não aplica compressão HTTP ou cache persistente; esses avisos continuam nos relatórios sem impedir as notas 100. Na publicação, configure compressão Brotli/gzip e cache conforme os recursos da hospedagem, permitindo revalidar os arquivos quando forem atualizados.

As fontes otimizadas podem ser recriadas com `python tools/optimize-fonts.py` em um ambiente com `fonttools[woff]` instalado. O script conserva os desenhos, métricas, kerning e metadados de licença; também verifica os caracteres usados no HTML/JS. Os OTFs originais continuam no projeto.

## Referências dos novos títulos

Capas de jogos disponíveis no CDN da Steam; a capa de Pokémon FireRed vem do [TheGamesDB](https://thegamesdb.net/game.php?id=3490). As novas artes de animes foram consultadas em [Frieren](https://frieren-anime.jp/intro/), [VIZ / Death Note](https://www.viz.com/death-note) e [Demon Slayer](https://demonslayer-anime.com/risshihen/).
