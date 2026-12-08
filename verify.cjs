/* verify.cjs – kontrollerar Ritualresans svarslogik, faktaunderlag och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: det rätta svaret först i varje rad */
const FACIT = [
  ['Synagogan', 'Moskén', 'Kyrkan'],
  ['Judendomen', 'Kristendomen', 'Islam'],
  ['Kaba', 'Klagomuren', 'Peterskyrkan'],
  ['För att rummet är heligt och man ska vara ren', 'För att skorna kan bli stulna', 'För att det är förbjudet att gå med skor utomhus'],
  ['De kristnas kyrka', 'Judarnas synagoga', 'Muslimernas moské'],
  ['Att man avstår från mat och dryck mellan soluppgång och solnedgång', 'Att man sover hela dagen', 'Att man bara äter kött'],
  ['Fredag kväll, när solen går ner', 'Söndag morgon', 'Måndag efter skolan'],
  ['Eid al-fitr', 'Pesach', 'Påsk'],
  ['Att judarna lämnade slaveriet i Egypten', 'Att templet byggdes', 'Att Toran skrevs'],
  ['I gudstjänsten, till minne av Jesu sista måltid', 'Bara på nyårsafton', 'Bara när någon fyller år'],
  ['Att inte äta fläskkött och inte blanda kött och mjölk', 'Att bara äta grönsaker', 'Att fasta varje fredag'],
  ['Tillåtet', 'Förbjudet', 'Heligt'],
  ['De fem Moseböckerna, med regler och berättelser', 'Bara psalmer', 'Berättelser om Muhammed'],
  ['Guds ord, som förmedlades till Muhammed', 'En samling sagor', 'En historiebok om Mekka'],
  ['En berättelse från vardagen som förklarar något större', 'En bön som upprepas många gånger', 'En lag som gäller för alla']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    if (!FACIT[i]) { fel.push(`uppgift ${i + 1}: saknar facit`); return; }
    if (u.svar[u.ratt] !== FACIT[i][0]) fel.push(`uppgift ${i + 1}: rätt svar är inte facits första (${FACIT[i][0]})`);
    if (FACIT[i].length !== u.svar.length) fel.push(`uppgift ${i + 1}: facit och korten har olika många rader`);
    FACIT[i].forEach((s, k) => { if (u.svar[k] !== s) fel.push(`uppgift ${i + 1} rad ${k + 1}: "${u.svar[k]}" ≠ facit "${s}"`); });
    const ratt = u.svar[u.ratt];
    if (u.q.toLowerCase().includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.bra + ' ' + u.fel2 + ' ' + u.svar.join(' ')).join(' ');
if (!/Toran/i.test(text) || !/fem Moseböckerna/i.test(text)) fel.push('Toran och de fem Moseböckerna saknas');
if (!/Kaba/i.test(text) || !/Mekka/i.test(text)) fel.push('Kaba i Mekka saknas');
if (!/Klagomuren/i.test(text) || !/Jerusalem/i.test(text)) fel.push('Klagomuren i Jerusalem saknas');
if (!/år 70/i.test(text)) fel.push('templets förstöring år 70 saknas');
if (!/ramadan/i.test(text) || !/solnedgång/i.test(text)) fel.push('ramadans fasta saknas');
if (!/sabbaten/i.test(text) || !/fredag kväll/i.test(text)) fel.push('sabbatens början saknas');
if (!/Eid al-fitr/i.test(text)) fel.push('eid al-fitr saknas');
if (!/Pesach/i.test(text) || !/Egypten/i.test(text)) fel.push('pesach och uttåget ur Egypten saknas');
if (!/Nattvarden/i.test(text) || !/sista måltid/i.test(text)) fel.push('nattvarden saknas');
if (!/kashrut/i.test(text) || !/fläskkött/i.test(text)) fel.push('kashrut och fläskköttet saknas');
if (!/halal/i.test(text) || !/haram/i.test(text)) fel.push('halal och haram saknas');
if (!/Koranen/i.test(text) || !/Muhammed/i.test(text)) fel.push('Koranen och Muhammed saknas');
if (!/arabiska/i.test(text)) fel.push('Koranens arabiska saknas');
if (!/liknelse/i.test(text) || !/barmhärtige samariten/i.test(text)) fel.push('liknelsen om den barmhärtige samariten saknas');
/* varje nivå ska ha en egen scen */
const scener = D.nivaer.map((n) => n.scen);
if (new Set(scener).size !== 3) fel.push('nivåerna delar scen');
['plats', 'ritual', 'regel'].forEach((s) => { if (!scener.includes(s)) fel.push(`scenen ${s} används inte`); });

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js', 'public/ljud/rosten.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citaten ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat1 = 'Ritualer och religiöst motiverade levnadsregler samt heliga platser och rum i kristendom, islam och judendom.';
const citat2 = 'Centrala tankegångar med koppling till ritualer, levnadsregler och heliga platser inom kristendom, islam och judendom, till exempel som de uttrycks i berättelser i Bibeln och andra religiösa urkunder.';
if (!html.includes(citat1)) fel.push('Lgr22-citatet RE.4-6.1.2 står inte ordagrant i index.html');
if (!html.includes(citat2)) fel.push('Lgr22-citatet RE.4-6.1.3 står inte ordagrant i index.html');
if (!html.includes('RE.4-6.1.2') || !html.includes('RE.4-6.1.3')) fel.push('Lgr22-koderna saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
