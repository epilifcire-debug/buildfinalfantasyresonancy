// Confere a integridade do guia: node tests/check-data.js
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const ctx = {}; vm.runInNewContext(fs.readFileSync(__dirname + '/../data.js', 'utf8') + ';this.C=CHARS;this.H=CHAPTERS;', ctx);
for (const ch of ctx.H) for (const [id, vis] of [...ch.time, ...ch.reserva]) {
  assert(ctx.C[id], `${ch.nome}: personagem ${id} não existe`);
  assert(vis.length, `${ch.nome}: ${id} sem Vision`);
}
for (const id of Object.keys(ctx.C)) assert(fs.existsSync(`${__dirname}/../img/${id}.webp`), `falta img/${id}.webp`);
console.log('ok:', Object.keys(ctx.C).length, 'personagens,', ctx.H.length, 'capítulos');
