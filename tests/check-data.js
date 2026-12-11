// Confere a integridade do guia: node tests/check-data.js
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const ctx = {}; vm.runInNewContext(fs.readFileSync(__dirname + '/../data.js', 'utf8') + ';this.C=CHARS;this.H=CHAPTERS;this.V=VISIONS;this.S=VSIZE;', ctx);
for (const ch of ctx.H) for (const [id, vis] of [...ch.time, ...ch.reserva]) {
  assert(ctx.C[id], `${ch.nome}: personagem ${id} não existe`);
  assert(vis.length, `${ch.nome}: ${id} sem Vision`);
}
for (const id of Object.keys(ctx.C)) assert(fs.existsSync(`${__dirname}/../img/${id}.webp`), `falta img/${id}.webp`);
console.log('ok:', Object.keys(ctx.C).length, 'personagens,', ctx.H.length, 'capítulos');
for (const [n] of Object.values(ctx.V).flat()) {
  const s = n.toLowerCase().replace(/[’']/g, '').replace(/ /g, '-');
  assert(ctx.S[s] && fs.existsSync(`${__dirname}/../img/visions/${s}.webp`) && fs.existsSync(`${__dirname}/../img/visions/${s}-icon.webp`), `falta arte da Vision ${n}`);
}
console.log('ok: artes das', Object.values(ctx.V).flat().length, 'Visions');
const kit = JSON.parse(fs.readFileSync(__dirname + '/../vkit.json', 'utf8'));
for (const s of Object.keys(ctx.S)) assert(kit[s] && kit[s].como && kit[s].mr.length === 9 && kit[s].awk.length === 4, `vkit incompleto: ${s}`);
console.log('ok: vkit com', Object.keys(kit).length, 'Visions');
