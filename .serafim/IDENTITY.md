# IDENTITY — SERAFIM Design System

**Nome:** serafim-design-system
**Dono:** Serafim Web
**Início:** 2026-12-11 (pedido do dono: "renovar e consolidar nosso design system do Serafim")
**Tipo:** documentação + tokens (sem app, sem build; Node 18+ sem dependências). Repositório **privado** `SerafimWeb/serafim-design-system`.

## Propósito
Um design system **geral** que cubra principalmente **serafim13, STERM e serafimweb** (o serafimweb é a base) e também os produtos derivados: **Olho do Pai** (estilo próprio derivado do Serafim) e **CYBERMECH** (derivado, mas diferente por ser jogo), mais a camada de **vídeo curto** do Pauta.

## Modelo
Primitivos `--s-*` → papéis `--t-*` → um tema por produto (`data-tema`). Tema `alvo` = proposta do sistema; `espelho` = cópia do que o produto usa hoje.

## Substitui
`D:\SERAFIMHUB\Design System\` (origem do curso interativo, geração de maio da marca). Não foi alterada nem apagada.

## O que NÃO é
- Não altera nenhum produto. Mudar um produto é outro pedido, no projeto dele.
- Não guarda código de outros projetos (kit de vídeo, componentes): guarda valores e regras.
- Não cobre (por ora) Pauta, Fé Diária, Selva MKT, read-me, CAPTIA, hipocondria: ver `docs/04`.

## Fontes
`serafim13/src/styles/tokens.css` (v1.0), `SERAFIM Sistema Visual.html` (22/06), `Design System/` (maio), `serafimweb` (`index.html`, `familia-digital/serafim-brand.css`, `CANON_GERAL.md`), `sterm-1/src/index.css`, `ODPv9/web` e `android/.../themes.xml`, `D:\DECEPTICONS` (`styles.css`, `DESIGN_SYSTEM_SITE.md`, `IDENTITY.md`), `pauta/videos` e `.claude/skills/video-curto`.
