/* app.js – Ritualresan. Heliga platser, ritualer och skrifter i kristendom,
   islam och judendom. Religionskunskap åk 4–6 (Lgr22 RE.4-6.1.2, RE.4-6.1.3).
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
  if (typ === 'plats') ritaPlats(w, h);
  else if (typ === 'ritual') ritaRitual(w, h);
  else ritaRegel(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* stjärna med sex uddar (Davidsstjärna) */
function sexuddig(x, y, r, farg) {
  ctx.fillStyle = farg;
  for (let k = 0; k < 2; k++) {
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + k * Math.PI / 3 + i * (Math.PI * 2 / 3);
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
}

/* halvmåne */
function halvmane(x, y, r, farg, bakgrund) {
  ctx.fillStyle = farg;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = bakgrund;
  ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.30, r * 0.86, 0, Math.PI * 2); ctx.fill();
}

/* Nivå 1: tre hus – synagoga, moské med minaret, kyrka med torn. */
function ritaPlats(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#EAF2F6';
  ctx.fillRect(0, 0, w, h * 0.50);
  ctx.fillStyle = '#F2C94C';
  ctx.beginPath(); ctx.arc(w * 0.90, h * 0.14, u * 0.05, 0, Math.PI * 2); ctx.fill();
  /* kullar och mark */
  ctx.fillStyle = '#DCE6CF';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.78);
  ctx.quadraticCurveTo(w * 0.30, h * 0.66, w * 0.60, h * 0.78);
  ctx.quadraticCurveTo(w * 0.82, h * 0.86, w, h * 0.76);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

  /* synagoga: hus med rundad gavel och Davidsstjärna */
  const ax = w * 0.19, ay = h * 0.44, aw = w * 0.20, ah = h * 0.30;
  ctx.fillStyle = '#EEDFC8'; ctx.strokeStyle = '#B99B72'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(ax, ay + ah);
  ctx.lineTo(ax, ay + h * 0.06);
  ctx.quadraticCurveTo(ax + aw / 2, ay - h * 0.05, ax + aw, ay + h * 0.06);
  ctx.lineTo(ax + aw, ay + ah);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  sexuddig(ax + aw / 2, ay + h * 0.09, u * 0.038, '#5B7FA6');
  /* tre valvfonster */
  ctx.fillStyle = '#BBD9E6';
  for (let i = 0; i < 3; i++) {
    const fx = ax + aw * (0.22 + i * 0.28), fy = ay + h * 0.15;
    ctx.beginPath();
    ctx.moveTo(fx, fy + h * 0.09);
    ctx.lineTo(fx, fy + h * 0.02);
    ctx.quadraticCurveTo(fx + aw * 0.08, fy - h * 0.02, fx + aw * 0.16, fy + h * 0.02);
    ctx.lineTo(fx + aw * 0.16, fy + h * 0.09);
    ctx.closePath(); ctx.fill();
  }
  text('synagoga', ax + aw / 2, h * 0.80, u * 0.042, '#3E4A42');

  /* moské: kupol och minaret */
  const mx = w * 0.44, my = h * 0.46, mw = w * 0.22, mh = h * 0.28;
  ctx.fillStyle = '#E7E1D3'; ctx.strokeStyle = '#A79C86'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(mx, my + h * 0.08, mw, mh - h * 0.08, u * 0.008); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx - u * 0.01, my + h * 0.08);
  ctx.quadraticCurveTo(mx + mw / 2, my - h * 0.10, mx + mw + u * 0.01, my + h * 0.08);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  /* minaret */
  const tx = mx + mw - u * 0.010;
  ctx.beginPath(); ctx.roundRect(tx, my - h * 0.20, u * 0.045, mh + h * 0.20, u * 0.006); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tx - u * 0.006, my - h * 0.20);
  ctx.lineTo(tx + u * 0.0225, my - h * 0.28);
  ctx.lineTo(tx + u * 0.051, my - h * 0.20);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  /* valvport */
  ctx.fillStyle = '#C9BFA8';
  ctx.beginPath();
  ctx.moveTo(mx + mw * 0.38, my + mh);
  ctx.lineTo(mx + mw * 0.38, my + h * 0.20);
  ctx.quadraticCurveTo(mx + mw * 0.5, my + h * 0.12, mx + mw * 0.62, my + h * 0.20);
  ctx.lineTo(mx + mw * 0.62, my + mh);
  ctx.closePath(); ctx.fill();
  text('moské', mx + mw / 2, h * 0.80, u * 0.042, '#3E4A42');

  /* kyrka: långhus med torn och kors */
  const kx = w * 0.72, ky = h * 0.50, kw = w * 0.20, kh = h * 0.24;
  ctx.fillStyle = '#F3E2C7'; ctx.strokeStyle = '#B99B72'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(kx, ky, kw, kh, u * 0.006); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C97B5A';
  ctx.beginPath(); ctx.moveTo(kx - u * 0.008, ky); ctx.lineTo(kx + kw / 2, ky - h * 0.08); ctx.lineTo(kx + kw + u * 0.008, ky); ctx.closePath(); ctx.fill();
  /* torn */
  const nx = kx + kw * 0.70;
  ctx.fillStyle = '#F3E2C7';
  ctx.beginPath(); ctx.roundRect(nx, ky - h * 0.16, kw * 0.24, h * 0.16, u * 0.004); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C97B5A';
  ctx.beginPath(); ctx.moveTo(nx - u * 0.004, ky - h * 0.16); ctx.lineTo(nx + kw * 0.12, ky - h * 0.26); ctx.lineTo(nx + kw * 0.24 + u * 0.004, ky - h * 0.16); ctx.closePath(); ctx.fill();
  /* kors */
  ctx.strokeStyle = '#8A5A1E'; ctx.lineWidth = Math.max(3, u * 0.010); ctx.lineCap = 'round';
  const cx = nx + kw * 0.12, cy = ky - h * 0.30;
  ctx.beginPath(); ctx.moveTo(cx, cy - h * 0.05); ctx.lineTo(cx, cy + h * 0.05); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - u * 0.022, cy - h * 0.015); ctx.lineTo(cx + u * 0.022, cy - h * 0.015); ctx.stroke();
  /* rundfonster */
  ctx.fillStyle = '#BBD9E6';
  ctx.beginPath(); ctx.arc(kx + kw * 0.34, ky + kh * 0.40, u * 0.030, 0, Math.PI * 2); ctx.fill();
  text('kyrka', kx + kw / 2, h * 0.80, u * 0.042, '#3E4A42');
}

/* Nivå 2: ritualbordet – ljus, bröd, bönematta och en månskära. */
function ritaRitual(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#E6EDF4';
  ctx.fillRect(0, 0, w, h * 0.40);
  /* natt och måne, för fastans och sabbatens kväll */
  ctx.fillStyle = '#2F3D56';
  ctx.beginPath(); ctx.arc(w * 0.86, h * 0.16, u * 0.062, 0, Math.PI * 2); ctx.fill();
  halvmane(w * 0.86, h * 0.16, u * 0.055, '#F6E7A8', '#2F3D56');
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#F6E7A8';
    ctx.beginPath(); ctx.arc(w * (0.10 + i * 0.13), h * (0.09 + (i % 2) * 0.06), u * 0.008, 0, Math.PI * 2); ctx.fill();
  }
  /* bord */
  ctx.fillStyle = '#C9A87A';
  ctx.beginPath(); ctx.roundRect(w * 0.06, h * 0.58, w * 0.88, h * 0.07, u * 0.010); ctx.fill();
  ctx.fillStyle = '#A98A5E';
  ctx.fillRect(w * 0.10, h * 0.65, u * 0.020, h * 0.18);
  ctx.fillRect(w * 0.86, h * 0.65, u * 0.020, h * 0.18);

  /* två ljus (sabbaten) */
  function ljus(x) {
    ctx.fillStyle = '#F3EDE0'; ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x - u * 0.016, h * 0.42, u * 0.032, h * 0.16, u * 0.004); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F2C94C';
    ctx.beginPath(); ctx.ellipse(x, h * 0.395, u * 0.014, u * 0.026, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E08A3C';
    ctx.beginPath(); ctx.ellipse(x, h * 0.405, u * 0.007, u * 0.014, 0, 0, Math.PI * 2); ctx.fill();
  }
  ljus(w * 0.22); ljus(w * 0.31);
  text('ljus', w * 0.265, h * 0.74, u * 0.040, '#5A4A34');

  /* bröd på en tallrik (nattvarden och pesach) */
  ctx.fillStyle = '#EFE6D6'; ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(w * 0.50, h * 0.545, u * 0.085, u * 0.030, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#D8B478'; ctx.strokeStyle = '#A9823F'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(w * 0.485, h * 0.515, u * 0.048, u * 0.026, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w * 0.545, h * 0.520, u * 0.040, u * 0.022, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  text('bröd', w * 0.50, h * 0.74, u * 0.040, '#5A4A34');

  /* bönematta (islam) */
  const px = w * 0.70, py = h * 0.36, pw = w * 0.20, ph = h * 0.22;
  ctx.fillStyle = '#8FA98C'; ctx.strokeStyle = '#5F7A5C'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, u * 0.008); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#E8EFE3'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(px + u * 0.014, py + u * 0.014, pw - u * 0.028, ph - u * 0.028, u * 0.006); ctx.stroke();
  /* mihrab-spets */
  ctx.beginPath();
  ctx.moveTo(px + pw * 0.35, py + ph * 0.72);
  ctx.lineTo(px + pw * 0.35, py + ph * 0.40);
  ctx.quadraticCurveTo(px + pw * 0.5, py + ph * 0.20, px + pw * 0.65, py + ph * 0.40);
  ctx.lineTo(px + pw * 0.65, py + ph * 0.72);
  ctx.stroke();
  text('bönematta', px + pw / 2, h * 0.74, u * 0.040, '#5A4A34');
}

/* Nivå 3: tre skrifter – Tora-rulle, Koranen och Bibeln. */
function ritaRegel(w, h) {
  const u = Math.min(w, h);
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#DCE6CF';
  ctx.fillRect(0, h * 0.80, w, h * 0.20);
  /* hylla */
  ctx.fillStyle = '#C9A87A';
  ctx.beginPath(); ctx.roundRect(w * 0.04, h * 0.74, w * 0.92, h * 0.05, u * 0.008); ctx.fill();

  /* Tora-rulle: två träspön med papper emellan */
  const rx = w * 0.10, ry = h * 0.30, rw = w * 0.20, rh = h * 0.40;
  ctx.fillStyle = '#F4EEDF'; ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, u * 0.006); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#A9823F'; ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    const y = ry + rh * (i / 5);
    ctx.beginPath(); ctx.moveTo(rx + u * 0.014, y); ctx.lineTo(rx + rw - u * 0.014, y); ctx.stroke();
  }
  ctx.fillStyle = '#8A6A3E';
  ctx.beginPath(); ctx.roundRect(rx - u * 0.014, ry - u * 0.016, rw + u * 0.028, u * 0.026, u * 0.012); ctx.fill();
  ctx.beginPath(); ctx.roundRect(rx - u * 0.014, ry + rh - u * 0.010, rw + u * 0.028, u * 0.026, u * 0.012); ctx.fill();
  sexuddig(rx + rw / 2, ry + rh * 0.30, u * 0.032, '#5B7FA6');
  text('Tora', rx + rw / 2, h * 0.66, u * 0.042, '#3E4A42');

  /* Koranen: stängd bok med halvmåne */
  const bx = w * 0.40, by = h * 0.42, bw = w * 0.20, bh = h * 0.28;
  ctx.fillStyle = '#4F7A6A'; ctx.strokeStyle = '#31564A'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, u * 0.008); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#E8D9A8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(bx + u * 0.014, by + u * 0.014, bw - u * 0.028, bh - u * 0.028, u * 0.006); ctx.stroke();
  halvmane(bx + bw / 2, by + bh * 0.42, u * 0.045, '#E8D9A8', '#4F7A6A');
  text('Koranen', bx + bw / 2, h * 0.66, u * 0.042, '#3E4A42');

  /* Bibeln: öppen bok med kors */
  const kx = w * 0.70, ky = h * 0.46, kw = w * 0.22, kh = h * 0.24;
  ctx.fillStyle = '#F4EEDF'; ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(kx, ky + kh);
  ctx.quadraticCurveTo(kx + kw * 0.25, ky + kh - u * 0.020, kx + kw / 2, ky + kh * 0.92);
  ctx.quadraticCurveTo(kx + kw * 0.75, ky + kh - u * 0.020, kx + kw, ky + kh);
  ctx.lineTo(kx + kw, ky);
  ctx.quadraticCurveTo(kx + kw * 0.75, ky + u * 0.020, kx + kw / 2, ky + kh * 0.08);
  ctx.quadraticCurveTo(kx + kw * 0.25, ky + u * 0.020, kx, ky);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(kx + kw / 2, ky + kh * 0.08); ctx.lineTo(kx + kw / 2, ky + kh * 0.92); ctx.stroke();
  ctx.strokeStyle = '#8A5A1E'; ctx.lineWidth = Math.max(2.5, u * 0.008);
  const cx = kx + kw / 2, cy = ky + kh * 0.36;
  ctx.beginPath(); ctx.moveTo(cx, cy - h * 0.045); ctx.lineTo(cx, cy + h * 0.045); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - u * 0.018, cy - h * 0.014); ctx.lineTo(cx + u * 0.018, cy - h * 0.014); ctx.stroke();
  text('Bibeln', kx + kw / 2, h * 0.66, u * 0.042, '#3E4A42');
}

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
  $('#nastarad').hidden = true;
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
    visaNasta();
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
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  layout();
  $('#nasta').scrollIntoView({ block: 'nearest' });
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
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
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
