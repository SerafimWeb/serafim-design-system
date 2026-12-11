# 04 · A família: o núcleo, os modos e os derivados

> Escopo pedido pelo dono (11/12): um design system **geral** que cubra principalmente **serafim13, STERM e serafimweb** (o serafimweb já é a base) e também os outros produtos, como o **Olho do Pai** (estilo próprio, derivado do Serafim) e o **CYBERMECH** (derivado, mas um pouco diferente por ser um jogo).

## O modelo

```
 PRIMITIVOS  --s-*  (tokens.css)            a paleta e as fontes da casa
      │
   PAPÉIS   --t-*  (temas.css)              fundo, texto, acento, ação, status, fonte, raio
      │
    TEMAS   data-tema="…"                   um por produto/superfície
```

- Um componente só lê **papéis** (`var(--t-accent)`). Trocar o produto é trocar `data-tema` na raiz: `<html data-tema="olho-do-pai">`.
- O tema `serafim` é o padrão (vale em `:root`); os outros **só sobrescrevem o que diferem** e herdam o resto.
- Tema `alvo` = o que o sistema propõe. Tema `espelho` = cópia do que o produto usa hoje (nada foi alterado no produto).
- Limite conhecido: um tema não padrão aninhado dentro de outro não padrão herda os papéis **do pai**, não os do `serafim`. Se isso importar, repita o papel no tema.

## Os temas

| Tema | Estado | Aplica a | Em uma frase |
|---|---|---|---|
| `serafim` | alvo (padrão) | serafim13 páginas públicas; serafimweb subpáginas (familia-digital, fullspectrum, engine) | marca editorial: ION, serifa grande, atmosfera de obsidiana |
| `operacional` | alvo | serafim13 (app) | a marca em modo de trabalho: IBM Plex, verde de ação, violeta de IA |
| `neon-verde` | espelho | serafimweb (home), Cyber Range | "Branding SERAFIM13": `#00ff9d` sobre `#020203`, Outfit |
| `sterm` | espelho | sterm-1 (Bug Bounty) | o time RED: preto puro, vermelho, raio 0, severidade |
| `olho-do-pai` | espelho | painel web e app Android | operacional calmo para pais: `#07090f`, ciano `#00d4ff`, Plex |
| `olho-da-mae` | espelho | landing da mãe | o Olho do Pai em rosa |
| `cybermech-jogo` | espelho | HUD do jogo | neon tático: verde = jogador, vermelho = IA, laranja = fogo |
| `cybermech-sala` | espelho | Esquadrão, Campanha, Hangar, Config | azul holográfico, Bahnschrift, ação laranja |
| `cybermech-site` | espelho | cybermech.online | âmbar industrial, Chakra Petch + Barlow, sem mono |

Veja todos lado a lado em `index.html` (seção "Temas").

## Contrato de derivação: o que um produto herda e o que pode trocar

**Herda sempre (o que faz parecer Serafim):**
1. a base escura azulada (qualquer preto-azulado da família serve; os oito "pretos" em uso são o mesmo para o olho);
2. a gramática de terminal (rótulo curto em CAIXA ALTA, `//`, `$`, severidade por cor);
3. status com significado fixo (ok verde, aviso âmbar, erro vermelho);
4. hairlines, brilho do acento como sombra;
5. a voz honesta (`docs/02` § 6);
6. a presença **discreta** da marca-mãe (emblema, "um produto Serafim Web", ©): o CYBERMECH já faz (vinheta uma vez, pulável, nunca no meio do combate).

**Pode trocar (é o que dá identidade própria):**
1. o **acento** e a **cor de ação**;
2. a família de fonte (Plex no painel do Olho do Pai, Inter no STERM, Consolas no jogo);
3. o raio (0 no STERM, 4 no painel, 12 no card editorial);
4. o **tom** (sossego no Olho do Pai, tático no jogo, técnico-direto no Serafim);
5. a semântica de cor própria, **desde que documentada** (no jogo: verde = jogador, vermelho = IA).

**Não troca (proposta):**
- o significado do status (nunca usar vermelho como "sucesso");
- a honestidade (regras de § 6, e as do Olho do Pai sobre transparência);
- a acessibilidade (4,5:1 em texto que se lê).

## Produto a produto

### serafim13 (primário no escopo)
Duas vestimentas no mesmo repositório: páginas públicas em `serafim` (ION) e o app em `operacional`. Hoje o app tem `--primary` verde `#00ffb3`, `neon-cyan` `#00eaff`, fundo `#05080f`, texto `#f8fafc` e declara IBM Plex Sans / Fraunces / JetBrains Mono no tailwind. O tema `operacional` encosta esses valores nos tokens do núcleo (`s-green`, `s-ion`, `s-black`): é uma mudança de tom, não de estrutura (`docs/05`).

### serafimweb (a base)
Três coisas convivem: a **home** (neon verde), as **subpáginas** (ION) e os materiais da `familia-digital` (ION, com `serafim-brand.css` próprio, que já é um subconjunto deste núcleo: mesmos nomes curtos `--ob`, `--ion`, `--chalk`). A pergunta central do dono está em `docs/01` § Decisões (1).

### STERM
Tema `sterm`. Deriva dos **times**: é o RED. O CSS se descreve como "SERAFIM BOUNTY PLATFORM - Design System; Cyberpunk/Hacker aesthetic with neon accents". Preto puro, vermelho `#e83030`, raio 0, Inter + JetBrains Mono, escala de severidade (crítica, alta, média, baixa, informativa). Fica como está; o alinhamento do vermelho com o RED do núcleo (`#ff3b4a`) é opcional.

### Olho do Pai
Temas `olho-do-pai` (painel, app Android) e `olho-da-mae` (landing em rosa). Deriva do **operacional**: o mesmo `#07090f`, o mesmo ciano `#00d4ff` e o mesmo violeta `#7c3aed` do `serafim.*` do serafim13. Troca: IBM Plex Mono em quase tudo (o painel usa Plex; a landing usa JetBrains + Inter: duas fontes para o mesmo produto, ver `docs/05`), raios de 4–6 px e o tom calmo. Regras do produto: consentimento e transparência, nunca "modo oculto", nunca pânico.

### CYBERMECH
Três registros, cada um um tema:
- **Jogo** (`cybermech-jogo`): a mesma gramática de terminal, com paleta **semântica de jogo**. Regra do dono: "nunca só azul e roxo". O verde neon é *sempre* o jogador; vermelho, *sempre* as IAs rebeldes. Fontes do sistema (sem webfont). A marca-mãe aparece como vinheta, © e o **Prédio Serafim** (com holograma do emblema) dentro do mapa; os anúncios dentro da cidade divulgam Olho do Pai e Serafim Web.
- **Sala de comando** (`cybermech-sala`): fora de combate, azul holográfico. Foi separada do terminal verde porque a janela "não era coesa" (P349).
- **Site** (`cybermech-site`): **independente por regra** (`DESIGN_SYSTEM_SITE.md`): âmbar, Chakra Petch + Barlow, proíbe mono. O documento dele continua sendo a fonte única do site; o tema só o espelha.

O próprio `styles.css` do jogo tem um bloco `--ds-*` (painel de desempenho) que usa os tokens do DS de maio: é o elo mais explícito do jogo com o sistema.

### Vídeo
Camada à parte (`docs/03`): não é `data-tema`, é o kit de canvas do Pauta, com o mascote Serafim e uma paleta por conta.

## Fora da família (por enquanto)

Têm identidade **própria e independente**; este repositório só marca a fronteira:

| Produto | Identidade |
|---|---|
| **Pauta** (app) | Inter, roxo (`262 70% 52%`), tema claro por padrão; a cor primária da marca vem do banco (`cor_primaria`) |
| **Fé Diária** / @divina.cristalina | dourado e vinho sobre creme (app, `38 75% 45%`); Cormorant + Inter. Nos vídeos: a Alva, marca separada |
| **Selva MKT** | terracota `#C4572A`, bege `#F5EFE3`, lavanda `#7B8CC4`, verde-teal `#3D7A6E` (guia de marca próprio) |
| `read-me`, `CAPTIA`, `hipocondria`, `content_engine`, `badgestudio` | **não levantados**; se algum deve entrar na família, vira um tema novo |

## Como adicionar um produto novo

1. Pergunte: ele é **filho** da casa (herda a gramática) ou **independente**? Independente fica em `docs/04` § "Fora da família".
2. Se for filho, copie o tema mais próximo em `tokens/temas.json`, troque só o que difere, e **preencha `estado`** (`alvo` ou `espelho`) e a `intencao`.
3. `node scripts/gerar.mjs` (valida e gera) e olhe o `index.html`.
4. No produto: `<link>` de `tokens.css` e `temas.css`, `data-tema` na raiz, componentes lendo só `--t-*`.
