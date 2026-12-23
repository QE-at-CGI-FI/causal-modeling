// Checks the page before it is published: the app script parses, and every sample opens.
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!scripts.length) throw new Error('index.html: no inline script found');
scripts.forEach((code, i) => new vm.Script(code, { filename: `index.html <script> #${i + 1}` }));
console.log(`ok  index.html: ${scripts.length} script(s) parse`);

for (const f of readdirSync('samples').filter((x) => x.endsWith('.json'))) {
  const m = JSON.parse(readFileSync(`samples/${f}`, 'utf8'));
  const ids = new Set(m.nodes.map((n) => n.id));
  const bad = m.edges.filter((e) => !ids.has(e.from) || !ids.has(e.to) || !['+', '-', '?'].includes(e.sign));
  if (!m.title || !m.nodes.length || bad.length) throw new Error(`samples/${f}: broken model`);
  console.log(`ok  samples/${f}: ${m.nodes.length} factors, ${m.edges.length} arrows`);
}
