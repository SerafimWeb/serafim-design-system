# HISTÓRICO DE DECISÕES — SERAFIM Design System

> Só acrescenta. Mais recente no fim.

## [2026-12-11] Modelo: núcleo + papéis + temas (e não "um sistema único")
- **Contexto:** o dono pediu um design system geral para serafim13, STERM, serafimweb, Olho do Pai e CYBERMECH. O levantamento achou 4 modos da marca em uso (ION, neon verde, operacional, maio) e derivados com identidade própria.
- **Decisão (Claude, proposta; o dono ainda não confirmou o modelo):** primitivos `--s-*` + papéis `--t-*` + um tema por produto. Um sistema único que forçasse todos a uma só cor apagaria a identidade que o dono quer preservar (Olho do Pai "tem estilo próprio", CYBERMECH "um pouco diferente por ser game").
- **Alternativa descartada:** unificar tudo no ION agora. Mudaria produtos no ar sem pedido.

## [2026-12-11] O núcleo é o ION; os modos do app e da home viram temas
- **Por quê:** o ION é o único modo que um documento declara canônico (`serafim13/src/styles/tokens.css`: "valor canônico do sistema visual", "aplicar em todos os projetos do ecossistema").
- **Risco assumido:** o dono disse que o **serafimweb é a base**, e a home do serafimweb é neon verde, não ION. Deixado como decisão nº 1 em `docs/01`. Inverter é editar `padrao` em `temas.json` e acrescentar os primitivos do neon verde.

## [2026-12-11] `tokens.css` v2 é superconjunto da v1.0 do serafim13
- Mantém os 71 nomes com o mesmo valor, **exceto `--s-glow-cyan`** (a v1 ainda usava o ciano antigo `52,210,230` num brilho de 6%; agora ION `47,212,238`). 9 nomes novos: `s-raised`, `s-wred`, `s-wred-g`, `s-violet`, `s-violet-ghost`, `s-n1..s-n4`.
- Verificado por comparação automática dos dois arquivos.

## [2026-12-11] Temas `espelho` copiam o produto; não o corrigem
- STERM, Olho do Pai, CYBERMECH ficam como estão. Alinhar valor (ex.: `#e83030` → `#ff3b4a`) é decisão do dono, por produto.

## [2026-12-11] Código de vídeo não é copiado do Pauta
- `kit.js`, `serafim.js`, `luz.js` ficam no Pauta ("uma lista, uma fonte"; o working tree do Pauta tinha trabalho do dono em andamento). Aqui só valores e regras em `video.json`.

## [2026-12-11] Pasta `Design System/` não foi movida nem apagada
- Ela tem 7 arquivos (`cyberlabs5-11.md`) que não achei em outro lugar, mais o bundle do curso de maio. Arquivar só com ordem do dono.
