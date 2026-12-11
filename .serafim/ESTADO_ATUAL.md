# ESTADO ATUAL — SERAFIM Design System

> Atualizar no fim de cada sessão.

## 2026-12-11 · sessão 1 (Claude)
**Feito**
- Levantamento por leitura de arquivos (nada aberto no app/jogo) de 4 "modos" da marca e dos derivados. Resultado em `docs/01-analise.md`.
- Núcleo `tokens/tokens.json`: 80 primitivos, **superconjunto do tokens.css v1.0 do serafim13** (71 nomes iguais; só `--s-glow-cyan` mudou, para o ciano ION; 9 nomes novos). Conferido por comparação automática.
- 9 temas em `tokens/temas.json`: serafim (padrão), operacional, neon-verde, sterm, olho-do-pai, olho-da-mae, cybermech-jogo, cybermech-sala, cybermech-site. Cada papel de cor também sai em `--t-*-hsl` (tripla, para shadcn/Tailwind).
- Camada de vídeo `tokens/video.json` (tela, gancho, paletas por conta, personagens, regras), extraída do Pauta (ramo `claude/nesta-cidade`, commit 8d1992f).
- Mapa de migração `tokens/legado.json` (51 achados).
- `index.html` (visualizador) renderizado num Chrome headless e conferido por captura de tela. `gerar.mjs --check` passa.
- Docs 01 a 05. Pasta antiga `Design System/` **intacta**.

**Nada foi alterado em nenhum produto** (serafim13, serafimweb, sterm-1, ODPv9, DECEPTICONS, pauta).

## Pendente / decisões do dono (detalhe em docs/01 § Decisões e docs/05)
1. Qual é a "cara base" do serafimweb: home neon verde ou ION das subpáginas (hoje o núcleo é ION porque é o único declarado canônico).
2. Operacional (IBM Plex) como modo oficial de app?
3. Alinhar valores dos derivados (vermelho do STERM, ciano do Olho do Pai)? Recomendação: não.
4. Azul do mascote nos vídeos separado do ION? Recomendação: manter.
5. Licença da Azonix (repositório fica privado até lá).
6. Arquivar `Design System/` em `_archive_misc` (antes copiar `uploads/cyberlabs5-11.md`, que só existem lá).
7. Ver se `landing-mae.html` está no ar.

## Não verificado
Renderização real dos produtos; uso por tela; `hipocondria`, `CAPTIA`, `content_engine`, `badgestudio`; app Android em si; licença da Azonix; outra cópia de `tokens.css` em `serafim13-arsenal/`.

## Kit Protocolo Serafim UM
Este projeto nasceu **enxuto**: `.serafim/` tem só IDENTITY, ESTADO_ATUAL e HISTORICO_DE_DECISOES; `PROTOCOLO_SERAFIM_UM.md` e `.claude/skills/` **não foram copiados** (o projeto não tem app nem banco). Copiar de `D:\SERAFIMHUB\pauta\` se virar necessário.
