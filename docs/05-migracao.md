# 05 · Migração e adoção (proposta; nada foi aplicado nos produtos)

> Esta é a lista do que **poderia** mudar em cada projeto para usar o sistema. Nenhum projeto foi tocado: `serafim13`, `serafimweb`, `sterm-1`, `ODPv9`, `D:\DECEPTICONS` e `pauta` estão como estavam. Cada item tem risco e pré-requisito; os que dependem do dono estão marcados **DECIDIR** (e em `docs/01` § Decisões).

## Princípios

1. **Espelhos primeiro.** Adotar os temas `espelho` não muda nenhum pixel: é só passar a ler `--t-*` em vez de valores soltos.
2. **Nada de redesenho em massa.** Valor só muda onde a diferença é imperceptível (os "mesmos pretos") ou onde o dono decidir.
3. **Por camadas**: (1) importar os tokens; (2) código **novo** lê papéis; (3) código antigo migra quando for tocado por outro motivo.
4. O mapa valor a valor está em `tokens/legado.json` e na seção "Deriva" do `index.html`.

## Como um projeto adota (5 passos)

1. Copie (ou referencie) `tokens/tokens.css`, `tokens/temas.css` e, se usar as classes de título, `tokens/tipografia.css`.
2. Ponha o tema na raiz: `<html data-tema="operacional">` (ou `olho-do-pai`, `sterm`, `cybermech-jogo`...).
3. Componente novo lê **só papéis**: `background: var(--t-bg-2); border: 1px solid var(--t-border); border-radius: var(--t-radius-lg);`.
4. **Projeto com shadcn/Tailwind (serafim13, STERM, Pauta)**: as variáveis são triplas HSL sem a função (`--primary: 162 100% 50%`) e não aceitam hex. Por isso cada papel de cor também sai como `--t-*-hsl`:
   ```css
   :root { --primary: var(--t-action-hsl); --background: var(--t-bg-hsl); --foreground: var(--t-fg-hsl); }
   /* o Tailwind continua igual: hsl(var(--primary) / <alpha-value>) */
   ```
5. Registre em `.serafim/HISTORICO_DE_DECISOES.md` do projeto qual tema adotou e o que ainda é valor solto.

## Por projeto

### serafim13 (escopo principal)

| Mudança | Risco | Obs |
|---|---|---|
| Trocar `src/styles/tokens.css` v1.0 pelo `tokens.css` v2 deste repositório | **baixo**: a v2 contém os 71 nomes da v1 com o mesmo valor, **exceto** `--s-glow-cyan`, que passa do ciano antigo `rgba(52,210,230,.06)` ao ION `rgba(47,212,238,.06)` (52,210,230 → 47,212,238, num brilho de 6% de opacidade: quase imperceptível). Há 9 nomes novos | verificado por comparação automática dos dois arquivos |
| Importar `temas.css` e pôr `data-tema="operacional"` no app | baixo, se só **novos** componentes lerem `--t-*` | páginas públicas ficam no padrão `serafim` |
| Ligar o shadcn aos papéis (passo 4) | **médio**: muda o tom do app. Hoje `--primary` = `#00ffb3` e passaria a `s-green` `#00e87a`; `neon-cyan` `#00eaff` → `s-ion` `#2fd4ee`; fundo `#05080f` → `#06070d`; texto `#f8fafc` → giz `#ece9e1` | **DECIDIR**: o giz quente num app denso pode não agradar |
| Alinhar `tailwind.config.js` (`serafim.cyan #00d4ff`, `serafim.bg #07090f`) ao núcleo | baixo (mesmo preto; ciano ligeiramente mais frio) | |
| `src/features/courses/content/` órfão, com zero imports (achado do CANON_GERAL §9b) | — | fora do escopo; só registro |

### serafimweb

| Mudança | Risco | Obs |
|---|---|---|
| `familia-digital/serafim-brand.css`: trocar o bloco `:root` por `tokens.css` + `aliases-curtos.css` | baixo: os nomes curtos são os mesmos (`--ob`, `--ion`, `--chalk`...); `--faz` passa a ter a Azonix antes da Orbitron | o CSS atual já é um subconjunto |
| **Home (`index.html`)**: manter em `neon-verde` ou migrar | **DECIDIR** (pergunta 1 de `docs/01`) | a home é a base visual de fato para muita gente; não toquei |
| `fullspectrum`, `engine.html` | nenhuma | já em ION |

### STERM (`sterm-1`)
Adotar o tema `sterm` como espelho: nenhuma mudança visual. Ligar `--primary: var(--t-action-hsl)` só se quiser a fonte única. Alinhar `#e83030` ao RED `#ff3b4a` do núcleo é **opcional** (**DECIDIR**); recomendação: não alinhar, é identidade do produto.

### Olho do Pai (`ODPv9`)
- Painel e Android: tema `olho-do-pai` como espelho; nenhuma mudança.
- **Uma fonte para o mesmo produto**: o painel usa IBM Plex Sans/Mono; a landing usa Inter + JetBrains Mono. **DECIDIR** se a landing passa a Plex (recomendação: sim, é o mesmo produto, e já é o modo operacional da casa).
- A rampa `ink` da landing (`#020509`…`#131d30`) e a `bg0..bg3` do painel (`#07090f`…`#141826`) são duas rampas para o mesmo escuro: unificar na do painel.
- `landing-mae.html`: verificar se está no ar; se não, arquivar.

### CYBERMECH (`D:\DECEPTICONS`)
- Jogo e sala: temas `cybermech-jogo` e `cybermech-sala` como espelhos; **nada muda**.
- O bloco `--ds-*` do painel de desempenho usa o giz do DS de maio (`#e4e1da`, `#34d399`...). Trocar por `s-text`/`s-ok`... é imperceptível e tira a última dependência do sistema de maio (baixo risco, baixa prioridade).
- Site: independente por regra; nada a migrar. O `DESIGN_SYSTEM_SITE.md` continua a fonte única do site.

### Pauta e vídeos
- `videos/_casa/kit.js`: renomear `COR.roxo` (é azul) e ajustar os dois restos roxos (`rgba(184,166,255,.5)`, `rgba(21,15,46,.92)`). Baixo risco, mas **muda vídeo já renderizado se renderizar de novo**: aplicar só em vídeo novo.
- Quando o kit mudar, atualizar `tokens/video.json` aqui (e vice-versa): o código vence.
- O app Pauta é independente (roxo); nada a migrar.

### Curso e `read-me` (geração de maio)
**DECIDIR**: o curso em produção (`serafim13/public/curso`) e o `read-me` ainda usam `#05060b` e o azul `#60a5fa`. Opções: (a) ficar como estão (são produtos de estudo/portfólio com cara própria); (b) migrar ao ION trocando as variáveis de `colors_and_type.css` (`--b2`/`--b3` → ION): mudança pequena de código, visível na cor. Recomendação: (b) no curso, que é vitrine da marca; deixar o `read-me`.

### Pasta antiga `D:\SERAFIMHUB\Design System\`
Copiar `uploads/cyberlabs5.md` a `cyberlabs11.md` (só existem lá) para onde o dono quiser, e então mover a pasta para `_archive_misc`. **Não feito.**

## Ordem sugerida

1. **Agora, sem risco:** publicar este repositório (feito), conferir em outro PC, e responder às decisões de `docs/01`.
2. **Próxima sessão, baixo risco:** `tokens.css` v2 no serafim13; `serafim-brand.css` em cima de `tokens.css` + aliases; arquivar a pasta antiga.
3. **Depois, com decisão:** ligar o shadcn aos papéis no serafim13 (tom do app); resolver a home; curso em ION.

## Manutenção do sistema

- A fonte é `tokens/*.json`. Depois de editar, **`node scripts/gerar.mjs`** (gera e valida) e **`node scripts/gerar.mjs --check`** (falha se algum arquivo gerado estiver desatualizado; serve de gate de commit).
- Valor novo em uso em algum produto: acrescentar em `tokens/legado.json` com o destino (`token`, `manter` ou `DECIDIR`).
- Produto novo: `docs/04` § "Como adicionar um produto novo".
