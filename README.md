# SERAFIM · Design System

Design system **geral** da casa Serafim Web: um **núcleo** (paleta, tipografia, gramática de terminal, status, voz) e um **tema por produto** (serafim13, serafimweb, STERM, Olho do Pai, CYBERMECH), mais a camada de **vídeo curto**. Substitui a pasta antiga `D:\SERAFIMHUB\Design System\` (que era a origem do curso, não um design system).

> **Repositório privado.** Contém a fonte Azonix, cuja licença de uso comercial ainda não foi conferida.

## Abrir

```bash
git clone https://github.com/SerafimWeb/serafim-design-system.git
cd serafim-design-system
# dê duplo clique em index.html (abre direto do disco; precisa de internet só para as fontes do Google)
node scripts/gerar.mjs --check     # opcional: confere os tokens (Node 18+, sem instalar nada)
```

`index.html` mostra os temas lado a lado, as cores, a tipografia, a tela de vídeo e o mapa de deriva. Tudo nela é gerado de `tokens/*.json`.

## O que tem aqui

| Pasta / arquivo | O que é |
|---|---|
| `index.html` | visualizador (temas, cores, tipografia, vídeo, deriva) |
| `tokens/tokens.json` | **fonte única** dos primitivos (`--s-*`). Superconjunto do `serafim13/src/styles/tokens.css` v1.0 |
| `tokens/temas.json` | **papéis** (`--t-*`) e os **9 temas**, um por produto/superfície |
| `tokens/video.json` | camada de vídeo: tela, gancho, paletas por conta, personagens, regras |
| `tokens/legado.json` | mapa de migração: cada valor em uso e para onde ir (`token`, `manter` ou `DECIDIR`) |
| `tokens/tokens.css`, `temas.css`, `aliases-curtos.css`, `dados.js` | **gerados** por `node scripts/gerar.mjs`; não edite à mão |
| `tokens/tipografia.css` | escala tipográfica semântica (`.ds-h1`, `.ds-kicker`...) |
| `docs/01-analise.md` | **a análise**: o que está obsoleto, quem deriva de quem, o que falta decidir |
| `docs/02-fundamentos.md` | o núcleo: essência, cor, contraste, tipografia, marca, voz |
| `docs/03-video-e-personagens.md` | tela, gancho, Serafim, Alva, Volkov, Bug, regras |
| `docs/04-familia-e-derivados.md` | o modelo núcleo + temas e cada produto |
| `docs/05-migracao.md` | o que mudaria em cada projeto (**nada foi aplicado**) e como adotar |
| `assets/` | emblema (`serafim-emblem.png`) e fonte Azonix |
| `referencia/` | o Sistema Visual de 22/06/2026 (kit master) e o snapshot do DS de maio |

## Como usar num projeto

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="tokens/temas.css">
<html data-tema="olho-do-pai">   <!-- serafim (padrão) | operacional | neon-verde | sterm | olho-do-pai | olho-da-mae | cybermech-jogo | cybermech-sala | cybermech-site -->
```
```css
.card { background: var(--t-bg-2); border: 1px solid var(--t-border); border-radius: var(--t-radius-lg); color: var(--t-fg); }
/* shadcn/Tailwind (triplas HSL): --primary: var(--t-action-hsl); */
```

## Estado

Primeira versão (11/12/2026). Os produtos **não foram alterados**. Faltam decisões do dono, listadas em `docs/01-analise.md` (a principal: qual é a "cara base" do serafimweb, a home neon verde ou o ION das subpáginas). A memória do projeto está em `.serafim/`.
