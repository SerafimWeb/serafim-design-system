# Serafim Web — Design System & Curso Interativo

Marca de **cibersegurança brasileira** (serafimweb.com). Diagnóstico e pentest de aplicações web em quatro níveis (N1 passivo → N4 pentest assistido), além de um **curso de cibersegurança** narrado pelos personagens-mentores **Kenji ZeroDay** e **Duda**.

Este projeto contém (1) a fundação de marca extraída das superfícies da Serafim e (2) o entregável principal: o **Curso Interativo — Módulo 0**, uma página única, gamificada e prática.

## Fontes recebidas
- `uploads/vetorserafim.png` — emblema alado (circuito + geometria sagrada hexagonal), ciano/azul, fundo transparente → copiado para `assets/serafim-emblem.png`.
- `uploads/lp_scans_n1_n4.html` — landing page dos Scans N1–N4 (**modo editorial/marketing** — fonte primária do sistema visual).
- `uploads/serafim_engine_tech.html` — página técnica "Engine" (**modo terminal/GitHub-dark**).
- `uploads/cyberlabs.md` — conteúdo digerido do Módulo 0 (hub + Lab 00/01/02 + integrador + specs de componentes).
- Referência online: serafimweb.com.

---

## CONTENT FUNDAMENTALS — como a Serafim escreve
- **Idioma:** português do Brasil. Direto, técnico mas acessível.
- **Pessoa:** fala com **"você"** (2ª pessoa). Confronta o leitor com perguntas reais ("Quanto do seu site está exposto agora mesmo?").
- **Tom:** confiante, sem hype barato. Vende urgência através de fato, não medo gratuito. "É grátis. É real. É agora."
- **Caixa:** títulos em serifa com **ênfase em itálico** ("*agora mesmo?*", "*começar.*"). Labels e kickers em CAIXA-ALTA monoespaçada com prefixo `//` (`// serafim scans · quatro níveis`).
- **Narrativa:** diálogos curtos entre **Kenji** (técnico, direto) e **Duda** (o porquê, a didática). Aspas de síntese ("Disciplina é o que separa quem configura ferramenta de quem resolve problema.").
- **Emoji:** usado com parcimônia e propósito — ícones de perfil (🛍️ 📈 💼 🏛️), marcadores de seção em conteúdo de curso (🎯 ⏱ 🛠 ✓ ⚠). Nunca decorativo em excesso.
- **Jargão:** técnico real (DMARC, HSTS, CSP, IDOR, MITRE ATT&CK, CVSSv3, LGPD/ANPD) sempre acompanhado da consequência em linguagem de gestor.

---

## VISUAL FOUNDATIONS
- **Cor:** base obsidiana azul-preta (`--ob #05060b` → `--ob5 #181b32`). Texto "giz" quente (`--chalk #e4e1da` → `--c4`). Acento azul (`--b2 #2563eb`, `--b3 #60a5fa`). **Cores semânticas por nível de scan**, reaproveitadas em todo o produto: verde N1 (`#34d399`), azul N2 (`#60a5fa`), âmbar N3 (`#fbbf24`), vermelho N4 (`#ef4444`).
- **Tipografia:** Cormorant Garamond (serif display, peso 300, itálico p/ ênfase) · Space Grotesk (corpo/UI, 300–600) · JetBrains Mono (terminal, labels, código) · **Azonix** (wordmark, self-hospedado em `fonts/Azonix.otf`).
- **Backgrounds:** sólidos escuros. Atmosfera = *radial-gradient* sutil no topo (`ellipse 70% 60% at 50% 0%`) com a cor do acento a ~8–10% de opacidade. Sem gradientes chamativos, sem texturas pesadas.
- **Cards:** superfície `--ob2`/`--ob3`, borda hairline (`--ln2 rgba(228,225,218,.09)`), raio 12–16px. Hover eleva levemente (`translateY(-2px)`) + glow do acento na borda. Barra de acento de 3px na lateral esquerda em cards de nível.
- **Sombras/glow:** sombra de profundidade (`0 18px 44px rgba(0,0,0,.4)`) combinada com glow azul difuso (`0 0 40px rgba(29,78,216,.06)`). Glows do acento via `color-mix`.
- **Bordas/raios:** 6px (botões pequenos), 8–10px (campos/callouts), 12–16px (cards), 50% (avatares/dots).
- **Animação:** entradas com `translateY(14px)+fade` em `.5–.7s`; easing favorito `cubic-bezier(.22,1,.36,1)`. Cursor de terminal piscando (`step-end`). Sem bounces exagerados.
- **Hover:** clarear (`brightness(1.12)`) em botões primários; borda/again texto → giz em ghosts. **Press:** `translateY(1px)`.
- **Terminal:** motivo central — barra com 3 "semáforos", título centralizado mono, corpo com prefixo `$`, severidades coloridas (ok verde / warn âmbar / err vermelho), barra de score.
- **Imagery:** o emblema alado é o único ativo gráfico; frio, ciano-elétrico, com glow. Tudo o mais é tipografia + terminal.

---

## ICONOGRAPHY
- **Sem biblioteca de ícones SVG/font dedicada** nas superfícies fornecidas. A marca usa:
  - **Glifos Unicode / símbolos** como ícones funcionais: `→ ✓ ✗ ⚠ ✦ ↗ ⧉ ↓ + ×`, semáforos `● ◀ ▶`.
  - **Emoji** para perfis e marcadores de conteúdo (ver Content Fundamentals).
  - **Prefixo `//`** monoespaçado como "ícone" de label/kicker.
- O **emblema Serafim** (`assets/serafim-emblem.png`) é a marca gráfica — usado no HUD (carregando conforme o progresso) e na tela de conclusão.
- No curso, nenhum ícone foi desenhado à mão em SVG; usamos glifos Unicode e o emblema PNG real, fiéis ao vocabulário da marca.

---

## ÍNDICE / MANIFESTO
| Arquivo | O que é |
|---|---|
| `Curso Serafim — Módulo 0.html` | **Entregável principal** — curso interativo de página única (React via Babel inline). |
| `course/store.jsx` | Estado global, persistência localStorage, XP/clearance, barramento de FX. |
| `course/ui.jsx` | Primitivas: terminal, checklist, callouts, campos auto-salvos, exportador .md, anel de progresso, emblema, camada de FX. |
| `course/hub.jsx` | Hub do módulo, captura de identidade, cards dos labs. |
| `course/lab00.jsx` · `lab01.jsx` · `lab02.jsx` · `integrador.jsx` | Módulo 0 — os quatro labs. |
| `course/lab03.jsx` … `lab08.jsx` · `integ1.jsx` | Módulo 1 — recon, headers, SSL/TLS, email, DNS, shadow IT + integrador. |
| `course/teach.jsx` · `teach2.jsx` · `teach3.jsx` | Widgets interativos de ensino (dissector de URL, console de headers, DMARC sim, SPF/DMARC builder, recon de subdomínios, matriz shadow IT, fingerprint, config generator, TLS matrix). |
| `course/integration.js` · `INTEGRATION.md` | Costuras de backend (endpoints sugeridos + contratos) — handoff para o IDE. |
| `course/app.jsx` | Shell, HUD, LabShell, roteamento por hash. |
| `colors_and_type.css` | Tokens de cor + escala tipográfica semântica. |
| `assets/serafim-emblem.png` | Emblema alado da marca. |
| `SKILL.md` | Definição de skill (compatível com Agent Skills). |

### O Curso (Módulos 0 e 1)
Página única multi-módulo, gamificada no enquadramento "**clearance / acesso classificado**" da marca (níveis CIVIL → GLADIATOR). Persiste todo o progresso e respostas no navegador.
- **Módulo 0 — Antes de Começar:** L00 Diagnóstico · L01 Mapeamento (scan N1 animado) · L02 Arsenal · Integrador Semana 1.
- **Módulo 1 — O Que Está Exposto:** L03 Recon Passivo · L04 Headers HTTP · L05 SSL/TLS · L06 Email Auth · L07 DNS · L08 Shadow IT · Integrador de Exposição.

Cada lab tem narrativa (Kenji/Duda/Reyna/Katya), simuladores interativos e um entregável `.md` real. Os dados dos simuladores são **client-side**; as costuras de backend estão documentadas em `INTEGRATION.md`.

Dopamina com bom gosto: pops de `+XP`, toasts de conquista, anel de progresso, emblema que carrega, e um *burst* de partículas na conclusão de lab/módulo — tudo dentro da paleta elegante da marca.

---

## ⚠️ CAVEATS / SUBSTITUIÇÕES
- **Fonte Azonix (wordmark):** self-hospedada em `fonts/Azonix.otf` via `@font-face` em `colors_and_type.css`. ✓ resolvido.
- As ferramentas externas (haveibeenpwned, MXToolbox, VirusTotal, etc.) abrem em nova aba; o "scan N1" embutido é uma **simulação fiel** dos achados do scan real da LP (não chama API).
