# 03 · Vídeo curto e personagens

> A camada de **vídeo**, extraída do Pauta em 11/12/2026 (`SerafimWeb/pauta`, ramo `claude/nesta-cidade`, commit `8d1992f`).
> Valores em `tokens/video.json`. O **código** que desenha (`videos/_casa/kit.js`, `serafim.js`, `luz.js`...) continua no Pauta; se divergir deste documento, **o código vence**.

## Por que existe uma camada separada

Vídeo é desenhado em canvas, com fontes do sistema e quadro de 1080 × 1920; não consome CSS. Por isso não é um tema `data-tema`: é um conjunto de **tokens e regras** que o kit de vídeo lê.

## A tela

| | |
|---|---|
| Formato | vertical 9:16 (Reels, Shorts, TikTok), 1080 × 1920 |
| Área segura | 896 × 979 px, a partir de y = 269 (o `explainroo check` mede). Título e gráfico ficam aqui |
| Faixa da legenda | em torno de `safe.top + 893`; selo, oferta e endereço ficam **acima** dela |
| Mascote | embaixo da legenda; o gráfico grande ocupa a parte de cima (~60% da altura) |
| Grade | 8 px; um raio de canto, uma sombra |
| Texto | o que se precisa ler: **48 px ou mais** (título 100–150, corpo 56–72, apoio 36–44); contraste mínimo 3:1 |
| Cor | com significado fixo (ex.: os quatro pedaços da senha têm sempre as mesmas cores) |

## O gancho (0 a 3 segundos)

Do estudo de 04/12 (`videos/GANCHOS-E-VISUAL.md`), depois do S02 (1.700 visualizações, 81 comentários, mas 3 s iniciais quase parados):

1. O quadro 0 já tem uma **promessa ou pergunta** (não título descritivo) e **já se mexe**.
2. Primeiro evento em **0,3 s**, segundo em **1,2 s**; nada parado por mais de **2 s**.
3. **Som em cada evento** (`thud`, `whoosh`, `pop`, `ding`).
4. O assunto **ocupa a tela** (a senha com 880 px; o Serafim a partir de 1,35 s).
5. **Laço aberto**: "no final eu mostro", contagem 3-2-1 ou pergunta A ou B.
6. Entrada em tranco (0,25 a 0,35 s) com antecipação e acomodação.
7. Cuidado com o `punch` (recentra a imagem e pode cobrir o título): prefira `jolt`.

O efeito disso na retenção é **hipótese**; só o Insights de cada vídeo diz.

## Estrutura de um vídeo

Um vídeo promete **uma** coisa e termina com **uma** pergunta e **uma** ação. Fase 1 (atual): "salve" ou "siga" + `serafimweb.com` discreto; sem venda na fala. Tela final limpa: logo, nome e a legenda falada; sem botão repetindo a fala.

Storytelling (`ROTEIROS-E-STORYTELLING.md`, depois do N01 "meio maluco"): comece por um **papel universal** (pai, filho, vizinho), sinta antes da regra, e deixe o produto como **alívio** nos últimos segundos. Personagem que ninguém conhece não segura ninguém.

## Personagens

| | Papel | Visual | Estado |
|---|---|---|---|
| **Serafim** | mascote e narrador da conta A (@serafimweb); reage como uma criança aprendendo | prisma hexagonal azul 3D com a ponta para cima (como o emblema), hexágono menor na frente, olhos de pílula, duas mãos flutuantes; sem asas por enquanto. Corpo `#267eff`, mão `#5cacff`, borda `#9ae8ff` | em uso. Expressões: normal, curioso, feliz, risada, surpreso, dúvida, alerta, preocupado, pensa |
| **Alva** (nome provisório) | apresentadora do @divina.cristalina | ser de luz 2D, mesma linguagem do Serafim (olhos de pílula, mãos flutuantes). **Sem aro de santo, sem asas, sem símbolo de uma fé só**. Ficha: `pauta/videos/_casa/fichas/luz.png` | em uso. 10 expressões, 6 poses de mão, a boca acompanha a voz. O nome nunca fica dentro do desenho |
| **Volkov** | chefe de operações do Clã Serafim (Plantão) | 50 e poucos anos, cabelo e barba grisalhos, cicatriz, jaqueta de couro, colete tático | **em espera**: o dono não gostou do desenho (29/11) |
| **Vector-09** | o "pai gigante" da série *Nesta cidade…* | Mech de 5 m do CYBERMECH, **imagem real do jogo** | em uso como imagem do jogo |
| **Androide A-1** | "o pequeno" (o filho) | casco branco, visor verde, imagem real do jogo | idem |
| **Bug** | o golpista: drone-mosquito de IA rebelde | blocos low-poly do jogo, vermelho escuro, olho aceso; **não existe no jogo**, é nosso; som: voz de locutor acelerada (efeito "esquilo"), grito **HUSS HUSS HUSS** | em uso |

Personas do Clã (Volkov, Katya, Kenji, Mary J…): quando voltarem, o caminho é o mesmo: **desenhadas em código, uma vez**, para saírem iguais em todo vídeo (gerar o rosto com IA a cada vídeo muda a pessoa).

### Regras dos personagens

- A **Alva não é espírito, anjo nem figura religiosa**; não "fala por Deus", não "recebe mensagens": ela **lê** os textos. Serve às quatro tradições do Fé Diária.
- Na série *Nesta cidade…*, **imagens reais do jogo**, nunca o elenco redesenhado em 2D (o dono recusou, 04/12). Só peças de interface (portas neon, letreiros) são desenhadas por cima.
- Nada de personagem ou marca de terceiros; ícones de conta são genéricos.
- Marca de conta nova (@divina.cristalina) **não herda** o Serafim nem o ION.

## Contas e paletas

| Conta | Fundo | Acento | Apresentador | Observação |
|---|---|---|---|---|
| **A · @serafimweb** | `#0a1224` | `#2eb8ff` (azul do mascote) | Serafim | voz do Leo Antonio (educativo) ou Gabriel (segurança) |
| **@divina.cristalina** | `#06121a` | dourado `#ffe3a0` | Alva | Instrument Serif; voz feminina; marca separada |
| **Nesta cidade…** | do jogo | do jogo (`NEON` em `cidade.js`) | o Serafim fecha | cores do jogo, não da marca |

O azul do mascote (`#2eb8ff`) **não é o ION** (`#2fd4ee`): é a cor do personagem. Recomendação: manter separado.

## Regras de conteúdo (obrigatórias)

- Nada de número, estatística ou prazo inventado; exemplo marcado "exemplo".
- Nunca "100% seguro", "à prova de", "grátis" (sem o dono confirmar), nem `serafimweb.com/scan` (o scan gratuito saiu do ar).
- Olho do Pai só como controle parental de menores, com transparência; nunca "espione". Nada de pânico: "o pai não compra pânico, compra sossego".
- Conteúdo religioso: não comparar tradições, nada de política, sem promessa de cura ou prosperidade; temas pesados citam o **CVV 188**; a IA é dita **uma vez**, "inteligência artificial **preparada** para acolher, acalmar e confortar" (não "treinada").
- Áudio de terceiros nunca entra no MP4; escolhe-se dentro do Instagram ao publicar.
- CYBERMECH nos vídeos: só os mapas Cidade Neon e Estação dos Cabos; sem máscara do Colossus, sem nomes de bots-paródia de IA, sem nada político, sem número interno; o fecho mostra "DISPONÍVEL EM CYBERMECH.ONLINE".

## O que está com dívida (herança, para quem mexer no kit)

- `kit.js`: a chave `COR.roxo` é **azul** (`#2f80ff`); a borda do cartão da senha (`rgba(184,166,255,.5)`) e o fundo do carimbo (`rgba(21,15,46,.92)`) são **restos da paleta roxa**. Renomear/ajustar quando o kit for tocado.
- A fonte Azonix e os modelos do Tripo3D só entram em vídeo depois de conferir a licença (já anotado no `PAUTAS.md`).
