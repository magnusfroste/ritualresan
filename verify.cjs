/* verify.cjs – kontrollerar Teknikvalets svarslogik, faktaunderlag och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: det rätta svaret först i varje rad */
const FACIT = [
  ['En flaska som du fyller på hemifrån om och om igen', 'En ny engångsflaska varje dag', 'Två engångsflaskor varje dag, så att det räcker'],
  ['Att hänga tvätten på en lina', 'Att köra torktumlaren på hög värme', 'Att köra torktumlaren hela natten'],
  ['En LED-lampa', 'En gammaldags glödlampa', 'En halogenlampa'],
  ['Att cykla', 'Att åka bil själv', 'Att bli skjutsad med bil varje dag'],
  ['En tygpåse som du tar med varje gång', 'En ny papperspåse varje gång', 'En plastpåse som du slänger efteråt'],
  ['De ger ingen el på natten och mindre på vintern', 'De låter mycket när de arbetar', 'De behöver bensin för att starta'],
  ['Det låter och syns långt i landskapet', 'Det släpper ut rök när det snurrar', 'Det måste stängas av på dagen'],
  ['Dammen stoppar fiskar som vandrar i älven', 'Det ger ingen el på vintern', 'Det kräver starkt solsken'],
  ['Batteriet kräver metaller som bryts i gruvor', 'Den kan inte köras i regn', 'Den låter mer än en bensinbil'],
  ['Det går åt energi och vatten att göra om papperet', 'Papperet blir giftigt när det återvinns', 'Papperet kan bara återvinnas om det är blött'],
  ['De kostar mer att köpa men ger mycket lägre elräkning över tid', 'De är billigare att köpa men drar mer el', 'De ger sämre ljus och måste bytas varje vecka'],
  ['Den är billig att köra men räckvidden blir kortare i kyla och laddningen tar tid', 'Den går längre i kyla och laddas på en sekund', 'Den kan bara köras på sommaren'],
  ['Elen blir förnybar men verken låter och förändrar utsikten', 'De ger ingen el men är helt tysta', 'De ger el bara när det regnar'],
  ['Elen blir förnybar och går att reglera, men fiskarna får svårt att vandra', 'Elen blir dyr och fiskarna mår bättre', 'Dammen ger ingen el på natten'],
  ['Tåget släpper ut mycket mindre per resa men tar längre tid', 'Tåget går snabbare men släpper ut mer', 'Flyget är bättre för miljön eftersom det går högre upp']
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
    if (!u.svar.includes(FACIT[i][0])) fel.push(`uppgift ${i + 1}: facits svar finns inte bland korten`);
    if (FACIT[i].length !== u.svar.length) fel.push(`uppgift ${i + 1}: facit och korten har olika många rader`);
    const ratt = u.svar[u.ratt];
    const q = u.q.toLowerCase();
    if (q.includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.bra + ' ' + u.fel2 + ' ' + u.svar.join(' ')).join(' ');
if (!/engångsflaskor/i.test(text)) fel.push('engångsflaskan saknas');
if (!/torktumlaren/i.test(text) || !/el/i.test(text)) fel.push('torktumlarens elförbrukning saknas');
if (!/LED-lampa/i.test(text) || !/liten del av elen/i.test(text)) fel.push('LED-lampans lägre elförbrukning saknas');
if (!/koldioxid/i.test(text)) fel.push('bilens koldioxid saknas');
if (!/påse som används många gånger/i.test(text)) fel.push('flergångspåsen saknas');
if (!/solceller|solcellerna/i.test(text) || !/natten/i.test(text)) fel.push('solcellernas natt saknas');
if (!/låter och syns/i.test(text)) fel.push('vindkraftens ljud och utsikt saknas');
if (!/fisk/i.test(text) || !/vandra/i.test(text)) fel.push('fiskvandringen saknas');
if (!/lithium/i.test(text) || !/kobolt/i.test(text)) fel.push('batteriets metaller saknas');
if (!/energi och vatten/i.test(text)) fel.push('pappersåtervinningens energi och vatten saknas');
if (!/lägre elräkning/i.test(text)) fel.push('LED-byttets lägre elräkning saknas');
if (!/räckvidden blir kortare i kyla/i.test(text)) fel.push('elbilens kyla saknas');
if (!/reglera/i.test(text)) fel.push('vattenkraftens reglerbarhet saknas');
if (!/mycket mindre per resenär än flyget/i.test(text)) fel.push('tågets utsläpp jämfört med flyget saknas');
/* varje nivå ska ha en egen scen */
const scener = D.nivaer.map((n) => n.scen);
if (new Set(scener).size !== 3) fel.push('nivåerna delar scen');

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

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Konsekvenser av teknikval: olika tekniska lösningars för- och nackdelar för människa och miljö.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('TK.4-6.1.3')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
