# 02 · Fundamentos do núcleo

> O que **todo** produto da casa herda. Valores em `tokens/tokens.json`; o que cada produto troca está em `docs/04`.
> Onde diz "(proposta)" é regra nova que o sistema sugere; o resto vem de documentos e código já existentes.

## 1. A essência (o que faz parecer Serafim)

1. **Base escura azulada** (obsidiana), nunca preto chapado nem cinza: `--s-black #06070d` e a rampa `--s-dark`, `--s-surface`, `--s-raised`, `--s-border`.
2. **Texto em giz quente** (`--s-text #ece9e1`), não branco puro.
3. **Um acento neon por produto** sobre a base escura, usado com economia (brilho sutil, no máximo uns 8–10% da superfície).
4. **Gramática de terminal**: rótulo mono em CAIXA ALTA, prefixo `//`, prompt `$`, severidade por cor (ok verde, aviso âmbar, erro vermelho).
5. **Linha fina** como borda (hairline, `--s-ln2`), cantos pequenos, sombra de profundidade com um brilho difuso do acento.
6. **Honestidade como estilo**: número só de fonte conferida, exemplo marcado como "exemplo", nada de promessa de proteção total (§ 6).

Isso é o que o Olho do Pai, o STERM e o CYBERMECH herdam, cada um com seu acento.

## 2. Cor

### Papéis (use sempre o papel `--t-*`, não o primitivo)

| Papel | O que é | Padrão (`serafim`) |
|---|---|---|
| `--t-bg`, `--t-bg-2`, `--t-bg-3` | página, card, elevado | `s-black`, `s-surface`, `s-raised` |
| `--t-fg`, `--t-fg-2`, `--t-fg-3` | texto principal, secundário, desativado | `s-text`, `s-text-3`, `s-text-4` |
| `--t-accent` | **marca** do produto: links, kickers, foco, destaque | `s-ion` |
| `--t-accent-2` | segundo acento | `s-gold` |
| `--t-action` / `--t-action-on` | botão primário e o texto sobre ele | `s-ion` / `s-black` |
| `--t-ok`, `--t-warn`, `--t-bad` | status | `s-ok`, `s-warn`, `s-red` |

`accent` e `action` são separados de propósito: no modo operacional a marca é ciano mas o botão é verde (o `--primary` do serafim13 é verde).

### Os quatro times (semântica da casa)

| Time | Cor | Significa |
|---|---|---|
| RED | `s-red-team #ff3b4a` | ofensiva |
| BLUE | `s-blue-team #3b8cff` | defesa |
| GREEN | `s-green-team #27e08a` | construção |
| GOLD | `s-gold-team #ffb627` | comunidade (Cyber Café) |

E os níveis de scan, herdados do DS de maio, com o mesmo matiz: **N1** verde (passivo), **N2** azul (ativo), **N3** âmbar (gladiator), **N4** vermelho (pentest): `--s-n1` … `--s-n4`. *(Os valores agora são os dos times; o matiz é o mesmo do DS de maio, mas isso não foi conferido nas telas.)*

**Duas cores com o nome "gold" não são a mesma**: `--s-gold #c9a04a` (áureo fosco, acento secundário) e `--s-gold-team #ffb627` (time Gold). O alias curto `--gold` aponta para o **time** (como no Sistema Visual de junho).

### Contraste (medido, WCAG, sobre `--s-black`)

| Token | Contraste | Uso |
|---|---|---|
| `s-text` | 16,6:1 | texto principal |
| `s-text-2` | 12,1:1 | parágrafo |
| `s-text-3` | 6,7:1 | secundário (6,3:1 sobre `s-surface`) |
| `s-text-4` | **2,8:1** | **só** desativado, decorativo, rótulo grande. **Não use para texto que precisa ser lido** (proposta) |
| `s-ion` / `s-green` / `s-term` | 11,3 / 12,3 / 11,7 | acentos, todos passam folgado |
| `s-red` / `s-red-team` / `s-blue-team` | 5,1 / 5,7 / 6,1 | passam em texto normal (≥ 4,5) |
| texto `s-black` sobre botão `s-ion` ou `s-green` | 11,3 / 12,3 | botão primário |

Regra (proposta): texto que o usuário precisa ler nunca fica abaixo de 4,5:1 (o site do CYBERMECH já adota isso; o vídeo usa 3:1 por ser texto grande).

## 3. Tipografia

Duas vozes, que se alternam conforme o modo:

| Modo | Títulos | Corpo | Mono |
|---|---|---|---|
| **Editorial** (marca, páginas públicas, materiais) | Cormorant Garamond 300, itálico na ênfase | Space Grotesk 300–600 | JetBrains Mono |
| **Operacional** (apps, painéis, consoles) | Fraunces (`font-display` no tailwind do serafim13) | **IBM Plex Sans** | JetBrains Mono (ou IBM Plex Mono no painel do Olho do Pai) |

- **Azonix** é o wordmark (a home e o Cyber Range a usam também como fonte de display); `Orbitron` é a reserva. Licença a conferir.
- **Kicker**: JetBrains Mono, 10 px, CAIXA ALTA, espaçamento `.18em`, cor do acento, prefixo `//` (`.ds-kicker` em `tokens/tipografia.css`).
- **Título com ênfase**: a palavra-chave em itálico e na cor do acento (`.ds-h1 em`).
- Escala semântica pronta: `.ds-h1`, `.ds-h2`, `.ds-h3`, `.ds-p`, `.ds-body`, `.ds-code`, `.ds-label`, `.ds-wordmark`.
- O kicker usa 10 px. O site do CYBERMECH tem regra própria: **nunca abaixo de 12 px e sem mono**.

## 4. Forma, movimento e atmosfera

- **Raios**: 4 px (denso: painel do Olho do Pai, HUD do jogo), 6–8 px (campos e botões), 12–16 px (card). STERM usa 0 por decisão de estilo.
- **Card**: superfície `bg-2`, borda `--s-ln2`, hover `translateY(-2px)` e brilho do acento na borda; barra de acento de 3 px na lateral esquerda em card de nível.
- **Sombra**: `--s-shadow-card` e `--s-glow-cyan` (o brilho agora usa o ciano canônico).
- **Movimento**: entrada com `translateY(14px)` + fade em 0,5–0,7 s, easing `--ease-expo`; hover clareia (`brightness(1.12)`) em botão primário; pressionar `translateY(1px)`; cursor de terminal piscando (`step-end`). Sem bounce. Respeitar `prefers-reduced-motion`.
- **Atmosfera** (modo editorial): gradiente radial sutil no topo com o acento a ~8–10%; cinco camadas no Sistema Visual de junho (canvas de fundo, aura, marca d'água do emblema com `mix-blend-mode: screen`, grão, vinheta, linha de varredura). O arquivo `referencia/sistema-visual-2026-06.html` é o kit completo.
- **Terminal**: barra com três "semáforos", título mono centralizado, corpo com prefixo `$`, barra de score.

## 5. Marca

| Peça | Arquivo | Observação |
|---|---|---|
| **Emblema** alado (circuito + hexágono de geometria sagrada, ciano) | `assets/serafim-emblem.png` (PNG 500 × 500 com alfa; mesmo arquivo do `vetorserafim.png`) | a marca gráfica oficial; clara sobre fundo escuro |
| **Wordmark** | texto em Azonix | "SERAFIM" / "SERAFIM WEB"; no Sistema Visual de junho o "WEB" é vermelho (`--s-wred`) |
| **Mascote Serafim** | desenhado em código no Pauta (`serafim.js`): prisma hexagonal azul 3D, ponta para cima como o emblema, olhos de pílula, mãos flutuantes, sem asas por enquanto | vive só nos vídeos; ver `docs/03` |
| `referencia/assets/serafim-logo-v2.png` | versão iluminada do emblema | **tem um fundo xadrez gravado na imagem e uma mancha preta no canto inferior direito**; só serve como marca d'água com `mix-blend-mode: screen`, como faz o Sistema Visual. Para qualquer outro uso, use o emblema |

Ícones: a casa **não tem biblioteca de ícones**. Usa glifos Unicode (`→ ✓ ✗ ⚠ ✦ ↗ ⧉`), o prefixo `//`, o emblema e emoji só com propósito (marcador de seção, perfil). O site do CYBERMECH tem ícones de linha próprios (`ico()`), só dele.

## 6. Voz e honestidade (vale para todo material público)

Vem da Serafim (README do DS de maio) e do Pauta; a extensão a **todos** os produtos é proposta.

- Português do Brasil, "você", direto, técnico mas acessível, confiante sem hype barato. Urgência por **fato**, não por medo.
- Jargão técnico sempre com a consequência em linguagem de gestor ("DMARC": quem se passa por você no e-mail).
- Sem número, estatística ou prazo inventado; só o que a lei, a documentação ou a página do produto diz. Exemplo sempre marcado como **exemplo**.
- Nunca "100% seguro", "à prova de", "impossível de hackear": usar "mais difícil", "reduz o risco".
- LGPD: dizer "dados pessoais"; multa só "até 2% do faturamento".
- Nunca dizer "grátis" sem o dono confirmar a regra atual (o scan gratuito saiu do ar em 29/11).
- Nada de marca, logo ou personagem de terceiros.
- **Olho do Pai** só como controle parental de menores, com transparência ("Sem modo oculto"); nunca "espione".
- O tom do Olho do Pai é **sossego**, não pânico (COPY.md).
