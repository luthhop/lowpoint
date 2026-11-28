import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VITRINE_IDS, vitrineProdutos } from '../src/lib/vitrine.mjs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const app = read('src/App.tsx');
const css = read('src/styles.css');

test('[TESTE] vitrine da landing: seleção fixa de 5, um por categoria (decisoes.md 28/11)', () => {
  assert.deepEqual(VITRINE_IDS, ['MLB75001430', 'MLB47111905', 'MLB19672271', 'MLB28083897', 'MLB26967981']);
  const decisoes = readFileSync(new URL('../../memoria/decisoes.md', import.meta.url), 'utf8');
  for (const id of VITRINE_IDS) assert.ok(decisoes.includes(id), `${id} registrado em decisoes.md`);
});

test('[TESTE] vitrine da landing: ordem fixa e produto ausente fica de fora', () => {
  const produtos = [...VITRINE_IDS].reverse().map(id => ({ id })).concat({ id: 'MLB57081243' });
  assert.deepEqual(vitrineProdutos(produtos).map(p => p.id), VITRINE_IDS);
  assert.deepEqual(vitrineProdutos([{ id: 'MLB19672271' }]).map(p => p.id), ['MLB19672271']);
});

test('[TESTE] vitrine da landing: sem veredito e sem Forest/Ochre', () => {
  const block = app.slice(app.indexOf('function LiveShowcase'), app.indexOf('function FAQ'));
  assert.doesNotMatch(block, /forest|ochre|stamp|Pode ir|Segura|Monitorando/i);
  const liveCss = css.split('\n').filter(l => /\.live-tag|\.live-when/.test(l)).join('\n');
  assert.doesNotMatch(liveCss, /forest|ochre/i);
  assert.ok(app.includes('Ver as 20 na vitrine ao vivo'));
});

test('[TESTE] movimento: regras do design.md no CSS da landing', () => {
  const semComentarios = css.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(semComentarios, /transition:\s*all/, 'nunca transition: all');
  assert.doesNotMatch(semComentarios, /ease-in[^-]|ease-in$/m, 'nunca ease-in');
  assert.doesNotMatch(semComentarios, /scale\(0\)/, 'nunca scale(0)');
  assert.doesNotMatch(semComentarios, /100vh|100dvh/, 'hero em svh');
  assert.match(semComentarios, /\.hero\{min-height:calc\(100svh/);
  assert.match(semComentarios, /prefers-reduced-motion:reduce/);
  // Todo :hover dentro de (hover:hover) and (pointer:fine).
  const outside = semComentarios.replace(/@media \(hover:hover\) and \(pointer:fine\)[^{]*\{[\s\S]*?\n\}/g, '');
  assert.doesNotMatch(outside, /:hover/, ':hover fora da media query');
  assert.doesNotMatch(app, /data-reveal/, 'sem revelar ao rolar em toda seção');
});

test('[TESTE] marca: Ochre só no carimbo SEGURA, círculo do −40% sem Ochre', () => {
  const semComentarios = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const ochreLines = semComentarios.split('\n').filter(l => /--ochre\)/.test(l));
  for (const l of ochreLines) assert.match(l, /stamp-hold|tone-hold/, `Ochre fora do SEGURA: ${l.trim().slice(0, 80)}`);
  assert.doesNotMatch(semComentarios, /#f00\b|#ff0000|#c00\b|\bred\b/i, 'sem vermelho');
});

test('[TESTE] história do exemplo coerente e marcada como ilustrativa', () => {
  const demo = JSON.parse(read('src/data/demo-history.json'));
  assert.equal(demo.baselineCents, 345000);
  assert.equal(demo.crossedOutCents, 600000);
  assert.deepEqual(demo.points.slice(-3).map(p => p.priceCents), [360000, 360000, 320000]);
  assert.ok(demo.illustrative);
  for (const t of ['Exemplo ilustrativo, preços fictícios.', 'Etiquetas: exemplo ilustrativo.', 'PS5 Digital · exemplo']) assert.ok(app.includes(t), t);
});
