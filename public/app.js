/* app.js – Teknikvalet. Teknikval och deras för- och nackdelar för människa
   och miljö. Teknik åk 4–6 (Lgr22 TK.4-6.1.3).
   Allt ritas i kod, ingen bildfil och ingen talsyntes – bara förinspelade
   mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'hem') ritaHem(w, h);
  else if (typ === 'energi') ritaEnergi(w, h);
  else ritaVag(w, h);
}

/* varningstriangel med utropstecken */
function varning(x, y, s) {
  ctx.fillStyle = '#E8B23A';
  ctx.strokeStyle = '#8A5A1E';
  ctx.lineWidth = Math.max(2, s * 0.05);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.58);
  ctx.lineTo(x + s * 0.58, y + s * 0.46);
  ctx.lineTo(x - s * 0.58, y + s * 0.46);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4A3418';
  ctx.beginPath(); ctx.roundRect(x - s * 0.06, y - s * 0.24, s * 0.12, s * 0.38, s * 0.05); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y + s * 0.28, s * 0.07, 0, Math.PI * 2); ctx.fill();
}

function gnista(x, y, s) {
  ctx.strokeStyle = '#D2553F';
  ctx.lineWidth = Math.max(2, s * 0.07);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.05, y - s * 0.30);
  ctx.lineTo(x - s * 0.12, y + s * 0.02);
  ctx.lineTo(x + s * 0.04, y + s * 0.02);
  ctx.lineTo(x - s * 0.08, y + s * 0.32);
  ctx.stroke();
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Nivå 1: hemmet – huset, cykeln, bilen och tvättlinan. */
function ritaHem(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#EAF2F6';
  ctx.fillRect(0, 0, w, h * 0.55);
  /* sol */
  ctx.fillStyle = '#F2C94C';
  ctx.beginPath(); ctx.arc(w * 0.09, h * 0.15, u * 0.055, 0, Math.PI * 2); ctx.fill();
  /* mark */
  ctx.fillStyle = '#DCE6CF';
  ctx.fillRect(0, h * 0.78, w, h * 0.22);

  /* hus */
  const hx = w * 0.52, hy = h * 0.36, hw = w * 0.30, hh = h * 0.42;
  ctx.fillStyle = '#F3E2C7'; ctx.strokeStyle = '#B99B72'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(hx, hy, hw, hh, u * 0.012); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C97B5A';
  ctx.beginPath(); ctx.moveTo(hx - u * 0.02, hy); ctx.lineTo(hx + hw / 2, hy - h * 0.16); ctx.lineTo(hx + hw + u * 0.02, hy); ctx.closePath(); ctx.fill();
  /* fönster med ljus */
  ctx.fillStyle = '#F6D77A'; ctx.strokeStyle = '#B99B72'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(hx + hw * 0.12, hy + hh * 0.18, hw * 0.28, hh * 0.30, u * 0.008); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(hx + hw * 0.58, hy + hh * 0.18, hw * 0.28, hh * 0.30, u * 0.008); ctx.fill(); ctx.stroke();
  /* dörr */
  ctx.fillStyle = '#9A7C58';
  ctx.beginPath(); ctx.roundRect(hx + hw * 0.40, hy + hh * 0.58, hw * 0.20, hh * 0.42, u * 0.006); ctx.fill();

  /* tvättlina med två plagg */
  ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = Math.max(2, u * 0.005);
  ctx.beginPath(); ctx.moveTo(w * 0.03, h * 0.22); ctx.lineTo(w * 0.46, h * 0.16); ctx.stroke();
  function plagg(x, y, f) {
    ctx.fillStyle = f; ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - u * 0.035, y); ctx.lineTo(x + u * 0.035, y);
    ctx.lineTo(x + u * 0.05, y + h * 0.10); ctx.lineTo(x + u * 0.02, y + h * 0.10);
    ctx.lineTo(x + u * 0.02, y + h * 0.17); ctx.lineTo(x - u * 0.02, y + h * 0.17);
    ctx.lineTo(x - u * 0.02, y + h * 0.10); ctx.lineTo(x - u * 0.05, y + h * 0.10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  plagg(w * 0.14, h * 0.19, '#9CC7C7');
  plagg(w * 0.30, h * 0.17, '#E8B4B8');

  /* cykel */
  const bx = w * 0.15, by = h * 0.68, r = u * 0.075;
  ctx.strokeStyle = '#4A6B7A'; ctx.lineWidth = Math.max(3, u * 0.009);
  ctx.beginPath(); ctx.arc(bx - r * 1.2, by + r, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(bx + r * 1.2, by + r, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - r * 1.2, by + r); ctx.lineTo(bx, by - r * 0.2);
  ctx.lineTo(bx + r * 1.2, by + r); ctx.lineTo(bx + r * 0.2, by - r * 0.2);
  ctx.lineTo(bx - r * 0.2, by - r * 0.2); ctx.lineTo(bx, by - r * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bx + r * 0.2, by - r * 0.2); ctx.lineTo(bx + r * 0.4, by - r * 0.9); ctx.stroke();
  text('cykel', bx, h * 0.90, u * 0.042, '#3E4A42');

  /* bil */
  const cx = w * 0.80, cy = h * 0.70, cw = w * 0.16, ch = h * 0.11;
  ctx.fillStyle = '#D2553F'; ctx.strokeStyle = '#9C3B2B'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(cx - cw / 2, cy, cw, ch, u * 0.012); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(cx - cw * 0.30, cy - ch * 0.55, cw * 0.62, ch * 0.60, u * 0.010); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#BBD9E6';
  ctx.beginPath(); ctx.roundRect(cx - cw * 0.24, cy - ch * 0.48, cw * 0.22, ch * 0.42, u * 0.005); ctx.fill();
  ctx.beginPath(); ctx.roundRect(cx + cw * 0.03, cy - ch * 0.48, cw * 0.22, ch * 0.42, u * 0.005); ctx.fill();
  ctx.fillStyle = '#3A3A3A';
  ctx.beginPath(); ctx.arc(cx - cw * 0.28, cy + ch, ch * 0.30, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + cw * 0.28, cy + ch, ch * 0.30, 0, Math.PI * 2); ctx.fill();
  text('bil', cx, h * 0.90, u * 0.042, '#3E4A42');
}

/* Nivå 2: energin – solceller, vindkraftverk och en damm. */
function ritaEnergi(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#E6F0F6';
  ctx.fillRect(0, 0, w, h * 0.62);
  /* sol */
  ctx.fillStyle = '#F2C94C';
  ctx.beginPath(); ctx.arc(w * 0.10, h * 0.16, u * 0.06, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#E0B33C'; ctx.lineWidth = Math.max(2, u * 0.006);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.10 + Math.cos(a) * u * 0.08, h * 0.16 + Math.sin(a) * u * 0.08);
    ctx.lineTo(w * 0.10 + Math.cos(a) * u * 0.105, h * 0.16 + Math.sin(a) * u * 0.105);
    ctx.stroke();
  }
  /* mark */
  ctx.fillStyle = '#DCE6CF';
  ctx.fillRect(0, h * 0.78, w, h * 0.22);

  /* hus med solcellspanel */
  const hx = w * 0.04, hy = h * 0.46, hw = w * 0.26, hh = h * 0.34;
  ctx.fillStyle = '#F3E2C7'; ctx.strokeStyle = '#B99B72'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(hx, hy, hw, hh, u * 0.010); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C97B5A';
  ctx.beginPath(); ctx.moveTo(hx - u * 0.015, hy); ctx.lineTo(hx + hw / 2, hy - h * 0.14); ctx.lineTo(hx + hw + u * 0.015, hy); ctx.closePath(); ctx.fill();
  /* panel på taket */
  ctx.save();
  ctx.translate(hx + hw * 0.52, hy - h * 0.075);
  ctx.rotate(-0.42);
  ctx.fillStyle = '#3C5A78'; ctx.strokeStyle = '#26394E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-hw * 0.20, -h * 0.035, hw * 0.40, h * 0.070, u * 0.004); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#6E8FAD'; ctx.lineWidth = 1.5;
  for (let i = 1; i < 4; i++) {
    const x = -hw * 0.20 + (hw * 0.40 / 4) * i;
    ctx.beginPath(); ctx.moveTo(x, -h * 0.035); ctx.lineTo(x, h * 0.035); ctx.stroke();
  }
  ctx.restore();
  text('solceller', hx + hw / 2, h * 0.90, u * 0.040, '#3E4A42');

  /* vindkraftverk */
  function vind(x, y, hojd) {
    ctx.strokeStyle = '#B8BEC4'; ctx.lineWidth = Math.max(3, u * 0.010); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hojd); ctx.stroke();
    const n = y - hojd;
    ctx.strokeStyle = '#8A939B'; ctx.lineWidth = Math.max(2.5, u * 0.008);
    for (let i = 0; i < 3; i++) {
      const a = i * (Math.PI * 2 / 3) - 0.5;
      ctx.beginPath();
      ctx.moveTo(x, n);
      ctx.lineTo(x + Math.cos(a) * hojd * 0.34, n + Math.sin(a) * hojd * 0.34);
      ctx.stroke();
    }
    ctx.fillStyle = '#5E6B76';
    ctx.beginPath(); ctx.arc(x, n, u * 0.012, 0, Math.PI * 2); ctx.fill();
  }
  vind(w * 0.44, h * 0.78, h * 0.44);
  vind(w * 0.58, h * 0.78, h * 0.34);
  text('vindkraft', w * 0.51, h * 0.90, u * 0.040, '#3E4A42');

  /* damm med vatten */
  const dx = w * 0.70, dy = h * 0.50, dw = w * 0.26, dh = h * 0.28;
  ctx.fillStyle = '#BBD9E6';
  ctx.beginPath(); ctx.roundRect(dx, dy + dh * 0.35, dw, dh * 0.65, u * 0.010); ctx.fill();
  ctx.fillStyle = '#A9A9A9'; ctx.strokeStyle = '#7C7C7C'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + dw * 0.18, dy);
  ctx.lineTo(dx + dw * 0.18, dy + dh); ctx.lineTo(dx, dy + dh); ctx.closePath(); ctx.fill(); ctx.stroke();
  /* fallande vatten */
  ctx.strokeStyle = '#8FB9CC'; ctx.lineWidth = Math.max(2, u * 0.007);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(dx + dw * 0.18 + u * 0.010, dy + dh * 0.15 + i * dh * 0.20);
    ctx.lineTo(dx + dw * 0.18 + u * 0.010, dy + dh * 0.30 + i * dh * 0.20);
    ctx.stroke();
  }
  /* fisk */
  ctx.fillStyle = '#5E8FA8';
  ctx.beginPath(); ctx.ellipse(dx + dw * 0.58, dy + dh * 0.70, u * 0.030, u * 0.016, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(dx + dw * 0.58 + u * 0.028, dy + dh * 0.70);
  ctx.lineTo(dx + dw * 0.58 + u * 0.048, dy + dh * 0.70 - u * 0.014);
  ctx.lineTo(dx + dw * 0.58 + u * 0.048, dy + dh * 0.70 + u * 0.014); ctx.closePath(); ctx.fill();
  text('vattenkraft', dx + dw / 2, h * 0.90, u * 0.040, '#3E4A42');
}

/* Nivå 3: vågen – fördel och nackdel i samma val. */
function ritaVag(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#EAF2F6';
  ctx.fillRect(0, 0, w, h * 0.30);
  ctx.fillStyle = '#DCE6CF';
  ctx.fillRect(0, h * 0.80, w, h * 0.20);

  const cx = w * 0.5, cy = h * 0.26, arm = w * 0.30;
  /* stativ */
  ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = Math.max(5, u * 0.014); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, h * 0.72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - w * 0.09, h * 0.72); ctx.lineTo(cx + w * 0.09, h * 0.72); ctx.stroke();
  /* vågbalk, lutad mot nackdelen */
  const lut = -0.13;
  const lx = cx - arm, ly = cy + Math.tan(lut) * -arm * -1;
  const rx = cx + arm, ry = cy + Math.tan(lut) * arm;
  ctx.strokeStyle = '#6E5F44'; ctx.lineWidth = Math.max(5, u * 0.012);
  ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
  ctx.fillStyle = '#6E5F44';
  ctx.beginPath(); ctx.arc(cx, cy, u * 0.016, 0, Math.PI * 2); ctx.fill();

  /* vänster vågskål: löv (fördel) */
  function skal(x, y, farg) {
    ctx.strokeStyle = '#6E5F44'; ctx.lineWidth = Math.max(2, u * 0.005);
    ctx.beginPath(); ctx.moveTo(x, y - h * 0.16); ctx.lineTo(x, y - h * 0.06); ctx.stroke();
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.09, y - h * 0.06);
    ctx.quadraticCurveTo(x, y + h * 0.03, x + w * 0.09, y - h * 0.06);
    ctx.closePath(); ctx.fill();
  }
  skal(lx, ly + h * 0.16, '#CFE0BE');
  skal(rx, ry + h * 0.16, '#F0D7B4');

  /* löv i vänster skål */
  const lfx = lx, lfy = ly + h * 0.10;
  ctx.fillStyle = '#6FA35B'; ctx.strokeStyle = '#4F7F3E'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lfx, lfy - u * 0.030);
  ctx.quadraticCurveTo(lfx + u * 0.045, lfy - u * 0.010, lfx, lfy + u * 0.035);
  ctx.quadraticCurveTo(lfx - u * 0.045, lfy - u * 0.010, lfx, lfy - u * 0.030);
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#4F7F3E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(lfx, lfy + u * 0.035); ctx.lineTo(lfx, lfy + u * 0.060); ctx.stroke();

  /* mynt i höger skål */
  const mx = rx, my = ry + h * 0.10;
  ctx.fillStyle = '#E8B23A'; ctx.strokeStyle = '#A87C1E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(mx, my, u * 0.034, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  text('kr', mx, my + u * 0.002, u * 0.030, '#6B4E12');

  text('fördel', lx, h * 0.62, u * 0.042, '#4F7F3E');
  text('nackdel', rx, h * 0.62, u * 0.042, '#8A5A1E');
  text('väg båda sidor', cx, h * 0.90, u * 0.042, '#5A4A34');
}

function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    setTimeout(function () { if (S.klar) stegaVidare(); }, 2400);
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  setTimeout(function () { if (S.klar) stegaVidare(); }, 2800);
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
