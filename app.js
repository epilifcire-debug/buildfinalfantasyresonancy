const VERSION = 'v' + self.APP_VERSION;
const main = document.getElementById('main');
const ORDER = Object.keys(CHARS);
document.querySelectorAll('[data-version]').forEach(el => (el.textContent = VERSION));

const tier = v => { const t = TIER[v.replace('’', "'")]; return t ? `<span class="tier ${t}" title="Tier ${t} na tier list">${t}</span>` : ''; };
const vslug = n => n.toLowerCase().replace(/[\u2019']/g, '').replace(/ /g, '-');
const img = (id, alt = '') => `<img src="img/${id}.webp" alt="${alt}" loading="lazy" decoding="async">`;

function home() {
  return `
  <section class="hero">
    <img src="img/hero.webp" srcset="img/hero-sm.webp 800w, img/hero.webp 1600w" sizes="(min-width: 1120px) 1120px, 100vw" alt="">
    <div>
      <h1>Guia de build</h1>
      <p>As melhores Visions e habilidades de cada personagem, e o time recomendado em cada capítulo até o fim da história.</p>
    </div>
  </section>
  <h2 class="sec"><span class="gem" aria-hidden="true"></span>Escolha um personagem</h2>
  <div class="grid">
    ${ORDER.map(id => `
      <a class="card" href="#/p/${id}">
        <div class="art">${img(id)}</div>
        <div class="info"><h3>${CHARS[id].nome}</h3><p>${CHARS[id].papel}</p></div>
      </a>`).join('')}
  </div>`;
}

function character(id) {
  const c = CHARS[id];
  if (!c) return notFound();
  const usos = CHAPTERS.flatMap(ch =>
    [...ch.time.map(m => [m, 'time']), ...ch.reserva.map(m => [m, 'reserva'])]
      .filter(([m]) => m[0] === id)
      .map(([m, onde]) => `<a href="#/c/${ch.id}">${ch.nome} <span>· ${m[1].join(', ')}${onde === 'reserva' ? ' (reserva)' : ''}</span></a>`));
  return `
  <a class="back" href="#/">← Personagens</a>
  <article class="detail">
    <div class="portrait">${img(id, c.nome)}</div>
    <div>
      <h1>${c.nome}</h1>
      <p class="meta"><span><b>Papel:</b> ${c.papel}</span><span><b>Entra:</b> ${c.entra}</span></p>
      <p class="lead">${c.destaque}</p>
      <p class="note">${c.resumo}</p>
      <section class="combo"><h3>Combo principal: ${c.combo.nome}</h3><p>${c.combo.texto}</p></section>

      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Visions recomendadas</h2>
      <ol class="list">
        ${c.visions.map(([v, t], i) => `<li><span class="n">${i + 1}</span><div><h3><a href="#/v/${vslug(v)}">${v}</a> ${tier(v)}</h3><p>${t}</p></div></li>`).join('')}
      </ol>

      ${c.final ? `
      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Build de fim de jogo</h2>
      <div class="endgame">
        <p><b>Vision:</b> ${c.final.vision} ${tier(c.final.vision)}</p>
        <ul class="abil">${c.final.habs.map(h => `<li>${h}</li>`).join('')}</ul>
        ${c.final.nota ? `<p class="note">${c.final.nota}</p>` : ''}
      </div>` : ''}

      ${usos.length ? `
      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Em cada capítulo</h2>
      <div class="chaps">${usos.join('')}</div>` : ''}

      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Escolha de diálogo sugerida</h2>
      <p class="note">${c.dialogo}</p>
      ${c.extra ? `<p class="note">${c.extra}</p>` : ''}
    </div>
  </article>`;
}

function member([id, visions, papel, dica]) {
  const c = CHARS[id];
  return `<li class="member">
    <div class="av">${img(id)}</div>
    <div>
      <h3><a href="#/p/${id}">${c.nome}</a></h3>
      <p class="role">${papel}</p>
      <p class="vis">${visions.map(v => `<b>${v}</b>`).join(' ou ')}</p>
      ${dica ? `<p class="tip">${dica}</p>` : ''}
    </div>
  </li>`;
}

function chapter(cid) {
  const ch = CHAPTERS.find(x => x.id === cid);
  if (!ch) return notFound();
  return `
  <nav class="seg" aria-label="Capítulos">
    ${CHAPTERS.map(x => `<a href="#/c/${x.id}"${x.id === cid ? ' aria-current="page"' : ''}>${x.nome}</a>`).join('')}
  </nav>
  <h1 class="chap-h">${ch.nome}</h1>
  <h2 class="sec"><span class="gem" aria-hidden="true"></span>Time ativo</h2>
  <ul class="team">${ch.time.map(member).join('')}</ul>
  ${ch.reserva.length ? `<h2 class="sec"><span class="gem" aria-hidden="true"></span>Reserva</h2><ul class="team">${ch.reserva.map(member).join('')}</ul>` : ''}
  <h2 class="sec"><span class="gem" aria-hidden="true"></span>Dicas do capítulo</h2>
  <ul class="notes">${ch.notas.map(n => `<li>${n}</li>`).join('')}</ul>`;
}

const TIER_TXT = { S: 'As melhores do jogo', A: 'Muito fortes', B: 'Boas em funções específicas', C: 'De nicho ou superadas' };
function visions() {
  const usa = n => ORDER.filter(id => CHARS[id].visions.some(([v]) => v === n)).map(id => `<a href="#/p/${id}">${CHARS[id].nome}</a>`);
  return `
  <h1 class="chap-h">Visions e ranks</h1>
  <p class="note">Tier list das Visions: S são as melhores, C as mais fracas ou de nicho. Em cada uma aparece quem a usa neste guia.</p>
  <a class="cta" href="#/e"><span class="gem" aria-hidden="true"></span><span><b>Ordem de evolução</b><small>Quais Visions despertar e upar primeiro, capítulo a capítulo</small></span></a>
  <nav class="seg" aria-label="Ranks">${Object.keys(VISIONS).map(t => `<a href="#/v" data-jump="t-${t}">Tier ${t}</a>`).join('')}</nav>
  ${Object.entries(VISIONS).map(([t, list]) => `
    <h2 class="sec" id="t-${t}"><span class="tier ${t} big">${t}</span>${TIER_TXT[t]}</h2>
    <ul class="vgrid">${list.map(([n, papel, el, pts]) => {
      const u = usa(n);
      const slug = n.toLowerCase().replace(/[\u2019']/g, '').replace(/ /g, '-');
      const [w, h] = VSIZE[slug] || [];
      return `<li class="vcard">
        ${w ? `<div class="vstage"><img src="img/visions/${slug}.webp" width="${w}" height="${h}" alt="" loading="lazy" decoding="async"></div>` : ''}
        <div class="vhead">
          <img src="img/visions/${slug}-icon.webp" width="56" height="56" alt="" loading="lazy" decoding="async">
          <div><h3>${n}</h3><p class="role">${papel} · ${el}</p></div>
        </div>
        <ul class="vpts">${pts.map(p => `<li>${p}</li>`).join('')}</ul>
        ${u.length ? `<p class="vuse">Usada por: ${u.join(', ')}</p>` : ''}
        <a class="vmore" href="#/v/${slug}">Como obter, habilidades e Mastery Rank</a>
      </li>`; }).join('')}
    </ul>`).join('')}`;
}

let VKIT = null; // carregado só ao abrir a página de uma Vision
const TIERS_AWK = ['Base', 'Awakening 1', 'Awakening 2', 'Awakening 3'];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const statTags = h => ['ap', 'mp', 'st'].filter(x => h[x] != null).map(x => `<span class="stat">${h[x]} ${x === 'st' ? 'Stagger' : x.toUpperCase()}</span>`).join('');

function visionDetail(slug) {
  const entry = Object.entries(VISIONS).flatMap(([t, l]) => l.map(v => [t, v])).find(([, v]) => v[0].toLowerCase().replace(/[’']/g, '').replace(/ /g, '-') === slug);
  if (!entry) return notFound();
  const [t, [n, papel, el]] = entry;
  const [w, h] = VSIZE[slug];
  const fill = () => {
    const k = VKIT[slug], box = document.getElementById('vkit');
    if (!box || !k) return;
    box.innerHTML = `
      <section class="combo"><h3>Como obter · ${esc(k.como.tipo)}</h3><p>${esc(k.como.texto)}</p></section>
      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Resonance (assinatura)</h2>
      <div class="endgame"><p><b>${esc(k.sig.nome)}</b></p><p class="note" lang="en">${esc(k.sig.desc)}</p></div>
      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Habilidades que ensina</h2>
      <p class="note">O que cada nível de Awakening libera e quanto AP custa para equipar.</p>
      ${k.awk.map(a => `
        <h3 class="awk">${TIERS_AWK[a.tier]}${a.item ? ` <span>· ${esc(a.item)}</span>` : ''}</h3>
        <ul class="list abil-list">${a.habs.map(x => `<li><div><h3>${esc(x.nome)} ${statTags(x)}</h3><p lang="en">${esc(x.desc)}</p></div></li>`).join('')}</ul>`).join('')}
      <h2 class="sec"><span class="gem" aria-hidden="true"></span>Mastery Rank</h2>
      <p class="note">MRP total necessário para cada rank e o que ele dá.</p>
      <ol class="list mr-list">${k.mr.map(r => `<li><span class="n">MR ${r.mr}</span><div>
        <p class="mrp">${r.mrp.toLocaleString('pt-BR')} MRP</p>
        ${r.itens.map(x => x.desc ? `<h3>${esc(x.nome)} ${statTags(x)}</h3><p lang="en">${esc(x.desc)}</p>` : `<h3>${esc(x.nome)}</h3>`).join('')}
      </div></li>`).join('')}</ol>`;
  };
  if (VKIT) setTimeout(fill);
  else fetch('vkit.json').then(r => r.json()).then(d => { VKIT = d; fill(); })
    .catch(() => { const b = document.getElementById('vkit'); if (b) b.innerHTML = '<p class="note">Não deu para carregar os dados desta Vision. Confira a conexão e tente de novo.</p>'; });
  return `
  <a class="back" href="#/v">← Visions</a>
  <article class="detail">
    <div class="portrait vportrait"><img src="img/visions/${slug}.webp" width="${w}" height="${h}" alt="${esc(n)}"></div>
    <div>
      <div class="vhead"><img src="img/visions/${slug}-icon.webp" width="56" height="56" alt="">
        <div><h1>${n} ${tier(n)}</h1></div></div>
      <p class="meta"><span><b>Papel:</b> ${papel}</span><span><b>Elementos:</b> ${el}</span></p>
      <div id="vkit"><div class="skel"></div><div class="skel"></div><div class="skel short"></div></div>
    </div>
  </article>`;
}

const rows = (head, data) => `<div class="scroll"><table class="stack"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${data.map(r => `<tr>${r.map((c, i) => `<td data-l="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sec = t => `<h2 class="sec"><span class="gem" aria-hidden="true"></span>${t}</h2>`;
function evol() {
  const E = EVOL, vl = n => { const s = vslug(n.replace(/ \(.*\)$/, '')); return VSIZE[s] ? `<a href="#/v/${s}">${n}</a>` : n; };
  return `
  <a class="back" href="#/v">← Visions</a>
  <h1 class="chap-h">Ordem de evolução das Visions</h1>
  <p class="note">Quais Visions despertar e subir de Mastery Rank primeiro, conforme a história avança.</p>
  ${sec('As regras')}
  <ul class="list">${E.regras.map(([t, d]) => `<li><span class="n">◆</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul>
  ${sec('Capítulo a capítulo')}
  <div class="evo">${E.caps.map(c => `
    <section class="evo-cap">
      <h3>${c.cap}</h3>
      ${c.novas.length ? `<p class="evo-new"><span>Novas Visions:</span> ${c.novas.map(vl).join(', ')}</p>` : ''}
      <dl>
        <dt>Despertar</dt><dd>${c.despertar}</dd>
        <dt>Mastery Rank</dt><dd>${c.mastery}</dd>
        <dt>Magicite</dt><dd>${c.shards}</dd>
        <dt>Onde farmar</dt><dd>${c.farm}</dd>
      </dl>
    </section>`).join('')}</div>
  <div class="two">
    <div>${sec('Despertares que mais valem')}
      <ol class="list">${E.despertarTop.map(([t, d], i) => `<li><span class="n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>
    <div>${sec('Mastery Ranks que mais valem')}
      <ol class="list">${E.masteryTop.map(([t, d], i) => `<li><span class="n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>
  </div>
  <p class="note small">Fontes: ffresonance.wiki (Visions para despertar, onde pegar cada Vision, melhor time e habilidades, Tablet Shards e Magicite).</p>`;
}

function farm() {
  const F = FARM;
  return `
  <h1 class="chap-h">Onde farmar</h1>
  <p class="note">EXP para upar, MRP para o Mastery Rank das Visions, Gil e Magicite para despertar. Valores base no Normal: EXP e Gil são iguais em qualquer dificuldade, MRP rende ×1,5 no Expert.</p>
  ${sec('Resumo rápido')}
  ${rows(['Objetivo', 'Inimigo', 'Onde', 'Recompensa', 'Desde'], F.rapido)}
  <p class="note small">* O wiki já mostra esse Cactuar de Dirnado a partir do cap. 2, mas ele é nível 30: na prática compensa a partir do cap. 4–5, quando a aeronave facilita voltar lá.</p>
  ${sec('Nível recomendado por capítulo')}
  <p class="note">Esteja no nível do último chefe antes de chegar nele e a história não pede grind.</p>
  ${rows(['Capítulo', 'Nível', 'Último chefe'], F.nivel)}
  ${sec('Zonas com mais chance')}
  <ul class="list">${F.zonas.map(([z, t]) => `<li><span class="n">◆</span><div><h3>${z}</h3><p>${t}</p></div></li>`).join('')}</ul>
  ${sec('Como chegar na ilha de Pharm (cap. 7–8)')}
  <ol class="notes steps">${F.ilha.map(x => `<li>${x}</li>`).join('')}</ol>
  ${sec('Como vencer cada alvo')}
  <ul class="list">${F.vencer.map(([z, t]) => `<li><span class="n">◆</span><div><h3>${z}</h3><p>${t}</p></div></li>`).join('')}</ul>
  ${sec('Bônus que multiplicam')}
  ${rows(['Bônus', 'Condição', 'Rende'], F.bonus)}
  ${rows(['Item ou habilidade', 'Para', 'O que faz'], F.itens)}
  <div class="combo"><h3>A conta no fim de jogo</h3>
    <ul class="abil">${F.conta.map(([a, b]) => `<li><span>${a}: <b>${b}</b></span></li>`).join('')}</ul></div>
  <a class="cta" href="#/e"><span class="gem" aria-hidden="true"></span><span><b>Em quais Visions gastar</b><small>A ordem de despertar e de Mastery Rank, capítulo a capítulo</small></span></a>
  ${sec('Shards de Magicite (para despertar)')}
  <p class="note">Cada Awakening de uma Vision pede uma peça: Shard para o 1, Magicite para o 2, Cryst para o 3. Quem desperta é o moogle, na maioria das cidades e na aeronave. Veja em cada Vision o que ela libera.</p>
  ${rows(['Peça', 'Libera', 'Onde conseguir'], F.magicite)}
  <div class="combo"><h3>Tablet Shards: as pedras que brilham</h3>
    <p>Pegue toda pedra brilhante em cidades e masmorras (são 99 em 48 lugares). Leve para a princesa do <b>Oblivion Palace</b>, no trecho de Grandport do Reino de Grandshelt: a cada poucas pedras ela abre um dos 25 baús, que dão 2 Magicite Shards, 1 Magicite, 1 Magicite Cryst, 2 Adamantite e a Lightbringer (com 99). A Dreadwing Mallet da Lid sai com 16.</p></div>
  ${rows(['Cap. · Ilha', 'Pedras', 'Total', 'Baús abertos'], F.tablets)}
  <div class="combo"><h3>Magicite sem limite: roubando com o Zidane</h3>
    <p>Baús, missões e chefes acabam. O Zidane ensina Steal no MR 1 (Mug no MR 5). O Awakening 1 dele aumenta a chance do item raro e o Awakening 3 (Treasure Hunter) garante. Aí todo roubo bem-sucedido rende:</p></div>
  ${rows(['Inimigo', 'Item raro', 'Onde'], F.roubo)}
  ${sec('Erros que desperdiçam tempo')}
  <ul class="notes">${F.erros.map(x => `<li>${x}</li>`).join('')}</ul>
  <p class="note small">Fontes: ffresonance.wiki (guias de farm, nível por capítulo e Tablet Shards) e bo3.gg (guia de farm por capítulo).</p>`;
}

const shard = '<div class="shard" aria-hidden="true"><i></i><i></i><i></i></div>';
function notFound() {
  return `<section class="sys">${shard}<h1>Essa página se partiu</h1>
    <p>O endereço não existe neste guia. Volte ao início para escolher um personagem ou capítulo.</p>
    <a class="btn" href="#/" style="display:inline-flex;align-items:center;text-decoration:none">Voltar ao início</a></section>`;
}
function errorScreen(msg) {
  main.innerHTML = `<section class="sys">${shard}<h1>O guia não carregou direito</h1>
    <p>Algo falhou ao montar esta tela. Tente de novo; se continuar, atualize o app.</p>
    <button class="btn" onclick="location.reload()">Tentar novamente</button>
    <details><summary>Detalhes para o suporte</summary><pre>${String(msg).replace(/[<&]/g, s => (s === '<' ? '&lt;' : '&amp;'))} · ${VERSION}</pre></details></section>`;
}
window.addEventListener('error', e => errorScreen(e.message));
window.addEventListener('unhandledrejection', e => errorScreen(e.reason));

function route() {
  const [, kind, arg] = (location.hash.replace(/^#/, '') || '/').split('/');
  const html = !kind ? home() : kind === 'p' ? character(arg) : kind === 'c' ? chapter(arg || '1') : kind === 'v' ? (arg ? visionDetail(arg) : visions()) : kind === 'f' ? farm() : kind === 'e' ? evol() : notFound();
  main.innerHTML = html;
  const tab = kind === 'e' ? 'v' : kind === 'c' || kind === 'v' || kind === 'f' ? kind : !kind || kind === 'p' ? 'p' : '';
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const name = kind === 'p' && CHARS[arg] ? CHARS[arg].nome : kind === 'c' ? (CHAPTERS.find(x => x.id === (arg || '1')) || {}).nome : kind === 'v' ? (arg ? 'Vision' : 'Visions') : kind === 'f' ? 'Farm' : kind === 'e' ? 'Ordem de evolução' : '';
  document.title = (name ? name + ' · ' : '') + 'Guia de Build — Final Fantasy Resonance';
  scrollTo(0, 0);
  if (kind) main.focus({ preventScroll: true });
}
addEventListener('hashchange', route);
// Atalhos dos ranks rolam até a seção sem trocar a rota.
main.addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if (a) { e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });
route();

// PWA: registra o SW e mostra o aviso quando houver versão nova esperando (sem trocar escondido).
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const box = document.getElementById('update');
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloading) { reloading = true; location.reload(); } });
  const offer = async worker => {
    let nova = 'nova versão';
    try { nova = 'v' + (await (await fetch('version.js', { cache: 'no-store' })).text()).match(/'([\d.]+)'/)[1]; } catch {}
    document.getElementById('up-v').textContent = `${VERSION} → ${nova}. Builds e times revisados.`;
    box.hidden = false;
    document.getElementById('up-now').onclick = e => { e.target.disabled = true; e.target.textContent = 'Atualizando…'; worker.postMessage('skipWaiting'); };
    document.getElementById('up-later').onclick = () => (box.hidden = true);
  };
  navigator.serviceWorker.register('sw.js').then(reg => {
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
  }).catch(() => {}); // sem SW (navegador antigo ou iframe): o guia funciona como site normal
}
