# CLAUDE.md — SERAFIM Design System

Design system geral da casa Serafim Web (núcleo + temas por produto + camada de vídeo). Projeto de **documentação e tokens**, sem app nem build: só Node (18+), sem dependências.

## Passo Zero
Leia `.serafim/IDENTITY.md`, `.serafim/ESTADO_ATUAL.md` e `docs/01-analise.md` (as decisões do dono em aberto) antes de mexer.

## Regras
- **A fonte é `tokens/*.json`.** `tokens.css`, `temas.css`, `aliases-curtos.css` e `dados.js` são **gerados**: edite o JSON e rode `node scripts/gerar.mjs`. Antes de commitar, `node scripts/gerar.mjs --check` tem de passar.
- **Compatibilidade com o `tokens.css` v1.0 do serafim13** (nomes `--s-*`): não renomeie nem apague um nome existente sem decisão do dono; o serafim13 importa esse arquivo.
- **Tema `espelho` copia o que o produto usa**: se o produto mudar, atualize o tema; não "corrija" o produto a partir daqui. Mudar um produto é outro pedido, no projeto dele.
- **Não copie código de outro projeto para cá** (kit de vídeo, componentes). Aqui ficam valores e regras; quem desenha mora no projeto de origem ("uma lista, uma fonte"). Em caso de dúvida, o código do produto vence.
- Valor novo encontrado em uso: acrescente em `tokens/legado.json` com destino (`token`, `manter` ou `DECIDIR`).
- Número, contraste e hex citados em `docs/` foram **medidos ou lidos do código**; não escreva de memória. Marque "(proposta)" o que for sugestão.
- **Repositório privado** até a licença da fonte Azonix ser confirmada pelo dono.
- Branch de trabalho: `claude/<tarefa>`; não commitar direto na `main` depois do primeiro push.
