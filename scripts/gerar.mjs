#!/usr/bin/env node
// Gera os arquivos derivados de tokens/tokens.json (a única fonte):
//   tokens/tokens.css          variáveis --s-* (compatível com serafim13/src/styles/tokens.css v1.0)
//   tokens/aliases-curtos.css  nomes curtos (--ob, --ion, --chalk...) para páginas estáticas
//   tokens/temas.css           papéis --t-* por tema ([data-tema="x"]); carregue DEPOIS de tokens.css
//   tokens/dados.js            os quatro JSON embrulhados para o index.html abrir direto do disco (file://)
//
//   node scripts/gerar.mjs            escreve os arquivos
//   node scripts/gerar.mjs --check    não escreve; sai com 1 se algum arquivo gerado estiver desatualizado
//                                     ou se os tokens tiverem erro (nome repetido, var() sem destino, cor inválida)
// Sem dependências: só o Node (18+).

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const T = (p) => join(raiz, 'tokens', p);
const checar = process.argv.includes('--check');

const tokens = JSON.parse(readFileSync(T('tokens.json'), 'utf8'));
const video = JSON.parse(readFileSync(T('video.json'), 'utf8'));
const legado = JSON.parse(readFileSync(T('legado.json'), 'utf8'));
const temas = JSON.parse(readFileSync(T('temas.json'), 'utf8'));

// ---------- validação ----------
const erros = [];
const nomes = new Map();
const curtos = new Map();
for (const g of tokens.grupos) {
  for (const t of g.tokens) {
    if (!/^[a-z0-9-]+$/.test(t.nome)) erros.push(`nome inválido: ${t.nome}`);
    if (nomes.has(t.nome)) erros.push(`nome repetido: ${t.nome}`);
    nomes.set(t.nome, t);
    if (t.curto) {
      if (curtos.has(t.curto)) erros.push(`alias curto repetido: ${t.curto}`);
      if (nomes.has(t.curto)) erros.push(`alias curto colide com nome: ${t.curto}`);
      curtos.set(t.curto, t.nome);
    }
    if (typeof t.valor !== 'string' || !t.valor) erros.push(`valor vazio: ${t.nome}`);
    if (/^#/.test(t.valor) && !/^#[0-9a-f]{6}$/i.test(t.valor)) erros.push(`hex inválido em ${t.nome}: ${t.valor}`);
  }
}
for (const t of nomes.values()) {
  for (const m of t.valor.matchAll(/var\(--([a-z0-9-]+)\)/g)) {
    if (!nomes.has(m[1])) erros.push(`${t.nome} usa var(--${m[1]}), que não existe`);
  }
}
for (const p of legado.papeis) {
  for (const a of p.achados) {
    const d = a.destino;
    if (d !== 'manter' && d !== 'DECIDIR' && !nomes.has(d)) erros.push(`legado: destino '${d}' não é um token (valor ${a.valor})`);
  }
}
// temas
const papeisOk = new Set(temas.papeis.map((p) => p.nome));
const padrao = temas.temas.filter((t) => t.padrao);
if (padrao.length !== 1) erros.push(`deve haver exatamente 1 tema padrão (achei ${padrao.length})`);
const idsT = new Set();
for (const t of temas.temas) {
  if (idsT.has(t.id)) erros.push(`tema repetido: ${t.id}`);
  idsT.add(t.id);
  for (const [k, v] of Object.entries(t.papeis)) {
    if (!papeisOk.has(k)) erros.push(`tema ${t.id}: papel desconhecido ${k}`);
    if (/^#/.test(v) && !/^#[0-9a-f]{6}$/i.test(v)) erros.push(`tema ${t.id}: hex inválido em ${k}: ${v}`);
    for (const m of v.matchAll(/var\(--([a-z0-9-]+)\)/g)) if (!nomes.has(m[1])) erros.push(`tema ${t.id}: ${k} usa var(--${m[1]}), que não existe`);
  }
  for (const [k, v] of Object.entries(t.extras ?? {})) {
    if (!/^[a-z0-9-]+$/.test(k)) erros.push(`tema ${t.id}: extra inválido ${k}`);
    if (!/^(#[0-9a-f]{6}|rgba?\(.*\))$/i.test(v)) erros.push(`tema ${t.id}: extra ${k} não é cor: ${v}`);
  }
}
if (padrao[0]) for (const p of papeisOk) if (!(p in padrao[0].papeis)) erros.push(`tema padrão sem o papel ${p}`);
if (erros.length) {
  console.error('ERROS nos tokens:\n - ' + erros.join('\n - '));
  process.exit(1);
}

// ---------- cor: resolve var(--x) até um hex e converte para a tripla HSL do shadcn/Tailwind ----------
function resolverHex(v, vistos = new Set()) {
  const m = /^var\(--([a-z0-9-]+)\)$/.exec(v.trim());
  if (m) {
    if (vistos.has(m[1])) return null;
    vistos.add(m[1]);
    const t = nomes.get(m[1]);
    return t ? resolverHex(t.valor, vistos) : null;
  }
  return /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim().toLowerCase() : null;
}
function hexParaHsl(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, sat = 0;
  if (d) {
    sat = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return `${Math.round(h)} ${Math.round(sat * 100)}% ${Math.round(l * 100)}%`;
}
const PAPEIS_COR = new Set(['bg', 'bg-2', 'bg-3', 'fg', 'fg-2', 'fg-3', 'accent', 'accent-2', 'action', 'action-on', 'ok', 'warn', 'bad']);

// ---------- geração ----------
const cab = (titulo) =>
  `/* ============================================================\n   ${titulo}\n   GERADO por scripts/gerar.mjs a partir de tokens/tokens.json (v${tokens.versao}, ${tokens.data}).\n   NÃO EDITE À MÃO: mude o JSON e rode \`node scripts/gerar.mjs\`.\n   ============================================================ */\n`;

const pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length));

let css = cab('SERAFIM · DESIGN TOKENS · v' + tokens.versao) + '\n:root {\n';
for (const g of tokens.grupos) {
  css += `\n  /* ── ${g.titulo} ── */\n`;
  const larg = Math.max(...g.tokens.map((t) => `--${t.nome}:`.length)) + 1;
  const largV = Math.max(...g.tokens.map((t) => t.valor.length + 1)) + 1;
  for (const t of g.tokens) {
    const nota = t.nota ? `/* ${t.nota} */` : '';
    css += `  ${pad(`--${t.nome}:`, larg)}${pad(t.valor + ';', largV)}${nota}`.trimEnd() + '\n';
  }
}
css += '}\n';

let alias = cab('SERAFIM · ALIASES CURTOS (páginas estáticas)') +
  '/* Nomes curtos do Sistema Visual de 22/06/2026 (--ob, --ion, --chalk...), apontando para os tokens canônicos.\n' +
  '   Use SÓ em HTML estático (como serafimweb/familia-digital). Em app, prefira os nomes --s-*. */\n\n:root {\n';
const larA = Math.max(...[...curtos.keys()].map((c) => c.length)) + 4;
for (const [c, n] of curtos) alias += `  ${pad(`--${c}:`, larA)}var(--${n});\n`;
alias += '}\n';

let tcss = cab('SERAFIM · TEMAS (papéis --t-*)') +
  '/* Carregue DEPOIS de tokens.css. O tema padrão (serafim) vale em :root; os outros valem dentro de um elemento com data-tema="id"\n   (ex.: <html data-tema="olho-do-pai">) e só sobrescrevem os papéis que diferem.\n   Os --t-*-hsl são a mesma cor como tripla HSL sem a função ("190 84% 55%"), para o padrão shadcn/Tailwind:\n   --primary: var(--t-action-hsl);  e depois  hsl(var(--primary) / .5). Só existem onde o papel resolve para um hex. */\n';
for (const t of temas.temas) {
  const seletor = t.padrao ? `:root,\n[data-tema="${t.id}"]` : `[data-tema="${t.id}"]`;
  tcss += `\n/* ${t.nome} · ${t.estado} */\n${seletor} {\n`;
  for (const p of temas.papeis) {
    if (!(p.nome in t.papeis)) continue;
    tcss += `  --t-${p.nome}: ${t.papeis[p.nome]};\n`;
    const hex = PAPEIS_COR.has(p.nome) ? resolverHex(t.papeis[p.nome]) : null;
    if (hex) tcss += `  --t-${p.nome}-hsl: ${hexParaHsl(hex)};\n`;
  }
  for (const [k, v] of Object.entries(t.extras ?? {})) tcss += `  --t-x-${k}: ${v};\n`;
  tcss += '}\n';
}

const dados =
  '// GERADO por scripts/gerar.mjs. Não edite.\n' +
  'window.SERAFIM_DS = ' + JSON.stringify({ tokens, video, legado, temas }) + ';\n';

const saidas = [
  [T('tokens.css'), css],
  [T('aliases-curtos.css'), alias],
  [T('temas.css'), tcss],
  [T('dados.js'), dados],
];

let desatualizados = 0;
for (const [arq, conteudo] of saidas) {
  const atual = existsSync(arq) ? readFileSync(arq, 'utf8') : null;
  if (atual === conteudo) continue;
  if (checar) {
    desatualizados++;
    console.error(`desatualizado: ${arq.replace(raiz, '.')}`);
  } else {
    writeFileSync(arq, conteudo);
    console.log(`escrito: ${arq.replace(raiz, '.')}`);
  }
}
if (checar) {
  if (desatualizados) { console.error('Rode: node scripts/gerar.mjs'); process.exit(1); }
  console.log(`ok: ${nomes.size} tokens, ${curtos.size} aliases curtos, ${legado.papeis.reduce((n, p) => n + p.achados.length, 0)} achados no mapa de migração.`);
} else {
  console.log(`${nomes.size} tokens, ${curtos.size} aliases curtos.`);
}
