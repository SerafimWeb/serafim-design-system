# 01 · Análise: o que existe, o que está obsoleto, o que preservar

> Levantamento de 11/12/2026, por **leitura dos arquivos** (nada foi aberto no app nem no jogo; só o visualizador deste repositório foi renderizado).
> Escrito para o dono. A decisão que mais pesa está no fim (§ "Decisões").

## Veredito

1. **`D:\SERAFIMHUB\Design System\` está obsoleta como design system.** Ela é a **origem do curso interativo** (o README abre com "Design System & Curso Interativo"; o entregável principal é o curso) e carrega a **geração de maio** da marca (fundo `#05060b`, azul `#60a5fa`). O `CANON_GERAL.md` do serafimweb (§9b, 10/07) já a chamava de "cópia-origem/histórico".
2. **Não existe um sistema único em uso: existem três "modos" da marca convivendo**, mais os derivados. O papel só declara um deles (o ION).
3. **Os produtos que você citou são filhos de modos diferentes** (§ "Quem deriva de quem"): o Olho do Pai herda do modo **operacional**; o STERM herda dos **times** (é o RED); o CYBERMECH herda a **gramática de terminal** e troca a paleta por uma semântica de jogo.
4. **O Pauta guarda o que mais vale preservar, e não são cores**: regras de vídeo (área segura, gancho), três personagens desenhados em código e as regras de honestidade. Está agora na camada de vídeo (`tokens/video.json`, `docs/03`).
5. **Modelo proposto: um núcleo e um tema por produto.** O núcleo tem a base comum; cada produto é um tema que só troca o que dá identidade própria. O que o produto usa hoje vira um tema *espelho* (nada muda lá); o que o sistema propõe vira um tema *alvo*. Está em `tokens/temas.json` e visível em `index.html`.

## Os modos da marca, como estão hoje

| | Modo | Fundo | Acento | Fontes | Onde está (verificado) | Papel |
|---|---|---|---|---|---|---|
| 1 | **ION** (Sistema Visual 22/06, `tokens.css` 23/06) | `#06070d` | ciano `#2fd4ee` | Cormorant + Space Grotesk + JetBrains + Azonix | serafim13: `tokens.css` importado por `index.css`; `#2fd4ee` em LandingPage, QuizSegurancaPage, ScanPublicPage, VerifyCertPage, CheckupOnboardingPage. serafimweb: `familia-digital/serafim-brand.css`, `fullspectrum/`, `engine.html` | **canônico no papel**: o `tokens.css` diz "valor canônico" e "aplicar em todos os projetos" |
| 2 | **Neon verde** ("Branding SERAFIM13" no cabeçalho do style.css do Range) | `#020202` (home) / `#020203` (Range) | verde `#00ff9d`, azul `#00a8ff`, ciano `#00e5ff` | **Outfit** + JetBrains + Azonix | `serafimweb/index.html` (a home); `SERAFIMCYBERSIMULATOR/frontend` | vivo. **Não achei documento que o declare canônico nem obsoleto** |
| 3 | **Operacional** | `#07090f` | ciano `#00d4ff`, violeta `#7c3aed`, verde `#00e87a`/`#00ff88` | **IBM Plex** (+ Fraunces no serafim13) + JetBrains | `serafim13/tailwind.config.js` (`serafim.*`) e `src/index.css`; painel do Olho do Pai (`ODPv9/web/dashboard.html`) e `themes.xml` do Android | vivo; é a base do app e do painel |
| 4 | **Maio** (pasta `Design System/`) | `#05060b` | azul `#60a5fa` / `#2563eb` | as de 1 | curso em produção (`serafim13/public/curso`); `read-me` (nenhum arquivo do `read-me` tem o ION) | **superado** por 1, ainda no ar |
| 5 | **Vídeo** (`pauta/videos/_casa`) | conta A: `#0a1224` | azul do mascote `#2eb8ff` | fontes do sistema | cerca de 20 projetos de vídeo | vivo e bem documentado; sem ligação com os outros |

O serafim13 mostra os modos 1 e 3 **dentro do mesmo repositório**: páginas públicas em ION, app em operacional. E o serafimweb mostra 1 e 2: home em neon verde, subpáginas em ION. Isso é o sintoma central: a **mesma marca em três vestimentas**, sem regra dizendo quando usar qual.

## Quem deriva de quem

| Produto | Deriva de | Herda | Troca (identidade própria) | Evidência |
|---|---|---|---|---|
| **Olho do Pai** (painel, app) | modo 3, operacional | fundo `#07090f`, ciano `#00d4ff`, verde neon, IBM Plex, mono nos rótulos, Azonix no wordmark | raio pequeno (4–6 px), ciano como ação, tom de sossego ("o pai não compra pânico, compra sossego", COPY.md) | `dashboard.html :root`; `themes.xml`; mesmo `#07090f`/`#00d4ff`/`#7c3aed` do `serafim.*` do serafim13 |
| Olho do Pai (landing) | modo 3, com desvio | violeta `#7c3aed`, ciano | **Inter + JetBrains** (o painel usa IBM Plex), rampa `ink` própria | `olho-do-pai.html :root` |
| Olho da Mãe (landing) | Olho do Pai | estrutura da landing | **rosa `#ff2975`** no lugar do ciano | `landing-mae.html :root` (não verifiquei se está no ar) |
| **STERM** | os quatro times (é o **RED**) | terminal/hacker, mono, escala de severidade | vermelho `#e83030` como primária, **preto puro, raio 0**, Inter | `sterm-1/src/index.css` (comentário: "SERAFIM BOUNTY PLATFORM - Design System; Cyberpunk/Hacker") |
| **CYBERMECH · jogo** | a gramática de terminal da casa | mono, rótulos curtos em CAIXA ALTA, colchetes, separador `//`; marca Serafim discreta (vinheta, ©, holograma no Prédio Serafim) | **paleta semântica de jogo**: verde = jogador, vermelho = IAs, laranja = fogo, ciano = aliados; "nunca só azul e roxo" (dono, 25/09); sem webfont | `IDENTITY.md` §2–3; `styles.css :root` |
| CYBERMECH · sala | decisão própria (P349) | — | azul holográfico `#3fe6ff` sobre `#04101c`, Bahnschrift, ação em laranja | `styles.css` (#squad-modal etc.) |
| CYBERMECH · site | **independente por regra** | — | âmbar `#ffd000`, Chakra Petch + Barlow, **proíbe mono e aparência de terminal** | `DESIGN_SYSTEM_SITE.md` ("o jogo em si tem linguagem própria e não segue este arquivo") |
| Vídeos "Nesta cidade…" | imagens reais do CYBERMECH + Serafim | o mascote fecha o vídeo | cenário do jogo; nada redesenhado em 2D | `NESTA-CIDADE.md` |

Um fio liga o jogo ao núcleo mesmo sem dizê-lo: o painel de desempenho do `styles.css` tem um bloco `--ds-*` que **se diz "design system Serafim"** e usa o giz `#e4e1da` e os estados `#34d399` / `#fbbf24` / `#ef4444`, ou seja, os tokens do **DS de maio**. O jogo "importou" o sistema de maio e trocou o acento para o verde dele.

## A deriva em números (arquivos que contêm o valor)

Contagem de **arquivos**, não de telas. A lista completa, com a origem de cada valor, está em `tokens/legado.json`.

- **Ciano / cor de marca em 6 valores**: `#2fd4ee`, `#34d2e6`, `#00e5ff`, `#00eaff`, `#00d4ff`, `#2eb8ff`. Alguns são papéis diferentes de propósito (o `#00d4ff` é do Olho do Pai; o `#2eb8ff` é o azul do mascote).
- **Verde em 7 valores**, dos quais 3 são papéis do ION (ação `#00e87a`, terminal `#3ee07f`, time `#27e08a`) e 4 são dos outros modos (`#00ff9d`, `#00ffb3`, `#00ff88`, `#39ff6a`).
- **Fundo escuro em 8 valores** que a olho nu são o mesmo preto: `#06070d`, `#05060b`, `#020202`, `#020203`, `#05080f`, `#07090f`, `#000000`, `#06080a`.
- **Fontes**: Space Grotesk, Outfit, IBM Plex, Inter e Segoe UI como "corpo" em produtos diferentes; Cormorant, Fraunces e Instrument Serif como "serifa".
- No `kit.js` do vídeo, a chave `COR.roxo` guarda um **azul** e dois desenhos têm restos da paleta roxa antiga. O app Pauta é roxo de propósito (`262 70% 52%`).

Isso importa porque quem abre a home, entra no app, joga o CYBERMECH e vê um vídeo vê vários "Serafins". Cada um faz sentido sozinho; falta a regra única que diga qual é qual.

## O que havia na pasta `Design System/` e para onde foi

| Conteúdo | Situação hoje | Destino |
|---|---|---|
| `course/*.jsx` (22) | `serafim13/public/curso/course/` é onde o curso evolui: **19 dos 22 já divergem** (só `store`, `teach` e `ui` idênticos) | nada a levar |
| `README.md`, `SKILL.md`, `colors_and_type.css` | idênticos aos de `serafim13/public/curso/` | snapshot em `referencia/legado-2026-05/` |
| `assets/serafim-emblem.png` | mesmo arquivo (hash igual) que `vetorserafim.png` | `assets/` |
| `fonts/Azonix.otf` | mesmo arquivo (hash igual) que `serafimweb/fonts/Azonix.otf` | `assets/fonts/` (**licença a conferir**) |
| `uploads/cyberlabs5.md` a `cyberlabs11.md` (7 arquivos) | **só existem aqui** (busca até profundidade 6 não achou cópia) | **não copiados**: copie antes de arquivar a pasta |
| `uploads/cyberlabs`, `02`, `02-05bd462e`, `2`, `3`, `4`, `lp_scans_n1_n4.html`, `serafim_engine_tech.html` | existem em `serafim13/public/curso/uploads/` | nada a levar |
| `Curso Serafim - Módulo 0.html` (bundle de maio), `screenshots/` (13 PNG), `INTEGRATION.md`, `thumbnail` | só aqui | não copiados (são do curso, não da marca) |

A pasta antiga **não foi alterada**. Depois que você confirmar, o destino natural é `_archive_misc`.

## O que o Pauta ensina e agora está registrado aqui

| O que | Onde estava | Onde está agora |
|---|---|---|
| Área segura do Reels (896 × 979, topo em y = 269), escala de tipo, grade de 8 px, texto mínimo de 48 px, contraste 3:1 | `GANCHOS-E-VISUAL.md`, `video-curto/SKILL.md` | `tokens/video.json` → `tela` |
| Receita do gancho (evento em 0,3 s e 1,2 s; nada parado mais de 2 s; som em cada evento) | `GANCHOS-E-VISUAL.md` | `tokens/video.json` → `movimento.gancho`; `docs/03` |
| Easings do kit, paletas por conta | `kit.js`, `fe.js`, `cidade.js`, `video.json` de cada vídeo | `tokens/video.json` |
| Personagens: Serafim, Alva, Volkov (em espera), Vector-09, A-1, Bug | `serafim.js`, `luz.js`, `volkov.js`, `NESTA-CIDADE.md` | `tokens/video.json` → `personagens`; `docs/03` |
| Regras de honestidade e de conteúdo religioso | `PAUTAS.md`, `divina-cristalina/PLANO.md` | `tokens/video.json` → `regras`; `docs/03` |

O **código** dos desenhos continua em `SerafimWeb/pauta`: copiá-lo criaria duas versões. Aqui ficam valores e regras; lá, quem desenha.

## O que não verifiquei

- **Nada foi aberto no app, no site no ar nem no jogo.** Tudo vem de leitura do código. As contagens são de arquivos, não de uso por tela. "Vivo em" quer dizer "o valor está no código".
- Os valores em HSL (serafim13, STERM) foram convertidos por mim para hex.
- Do Olho do Pai li o painel web, a landing, a variante "mãe" e o `themes.xml`; não abri o app Android em si. Não sei se a landing da mãe está no ar.
- Não olhei o visual de `hipocondria`, `CAPTIA`, `content_engine`, `badgestudio`, `read-me` (além da paleta) nem os produtos independentes (Fé Diária, Selva MKT, Pauta): `docs/04` só marca a fronteira.
- Não conferi a **licença da Azonix** (o `PAUTAS.md` já mandava conferir). Ela já é servida no site; mesmo assim, **mantenha este repositório privado** até confirmar.
- Há outra cópia de `tokens.css` em `serafim13-arsenal/src/styles/` (mesmo tamanho) que não comparei byte a byte.

## Decisões que dependem de você

1. **Qual é "a cara base" do serafimweb?** Você disse que o serafimweb é a base. Mas ele tem duas: a **home** (neon verde, Outfit, `#020202`) e as **subpáginas** (ION, Cormorant, `#06070d`). Eu usei o **ION como núcleo** porque é o único que está documentado como canônico (`tokens.css`: "valor canônico", "aplicar em todos os projetos"). Um indício a favor: o próprio `SERAFIM Sistema Visual.html` (22/06) se intitula na tela **"Sistema Visual · porta de entrada redesenhada"**, isto é, o ION foi desenhado como a **nova home**; a home no ar continua no neon verde, então esse redesenho parece nunca ter sido aplicado (não verifiquei a história dessa decisão). Se a home é a que você considera "o Serafim", dá para inverter: o tema padrão passa a ser `neon-verde` e o ION vira tema. O gerador já suporta; a troca é editar `tokens/temas.json` (`padrao`) e acrescentar os primitivos do neon verde em `tokens/tokens.json`.
2. **Operacional (app e painel)**: concordo em tratá-lo como o modo de trabalho da marca, com IBM Plex? Ele já é a base do serafim13 e do Olho do Pai.
3. **Alinhar valores dos derivados?** O STERM usa `#e83030` onde o núcleo tem o RED `#ff3b4a`; o Olho do Pai usa `#00d4ff` onde o ION é `#2fd4ee`. Recomendação: **não mexer** agora; são identidade do produto. Alinhar só se você quiser que pareçam mais irmãos.
4. **Vídeo**: manter o azul do mascote (`#2eb8ff`) separado do ION? Recomendação: manter.
5. **Azonix**: confirmar a licença antes de tornar algo público.
6. **Pasta antiga**: eu movo para `_archive_misc` quando você mandar (depois de copiar `uploads/cyberlabs5-11.md`).
