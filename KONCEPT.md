# KONCEPT – Teknikvalet

**Mål (en sak per app):** eleven ska kunna väga för- och nackdelar med ett teknikval, inte bara
säga att en lösning är "bra för miljön".

**Målgrupp:** teknik åk 4–6 (9–12 år). Läskunnig, men korta rader och en fråga i taget.

**Kärnmekanik:** en fråga, tre svarskort, tryck. Rätt svar lyser och en förklaring skrivs och läses
upp. Fel svar kostar inget: en ledtråd, sedan nytt försök, och efter två försök lyser rätt kort.
Tre nivåer med fem uppgifter var, stjärna per avklarad nivå, ingen timer och inga liv.

**Nivåerna:**
1. *Bättre val* – två lösningar som gör samma nytta; välj den som belastar miljön minst
   (flergångsflaska, tvättlina, LED, cykel, tygpåse).
2. *Nackdelen* – lösningen är bra för miljön, men vad är baksidan? (solceller på natten,
   vindkraftens ljud, dammens fiskvandring, elbilens batterimetaller, pappersåtervinningens energi).
3. *Väg för och nackdel* – ett vägval där svaret måste rymma båda sidorna (LED-byte i skolan,
   elbil i Norrland, vindkraft nära byn, damm i älven, tåg i stället för flyg).

**5-minuterssession:** 15 frågor, ca 15 sekunder per fråga med förklaring.

**Belöning barnet kan berätta om:** "Jag klarade vågen" – tre stjärnor och en avslutande rad om att
väga fördelar mot nackdelar.

**Vad barnet lär:** att varje teknisk lösning har både nytta och kostnad, att "förnybar" inte betyder
"utan baksida", och att kunna säga båda sidorna om ett val.

**Lgr22:** TK.4-6.1.3 – "Konsekvenser av teknikval: olika tekniska lösningars för- och nackdelar för
människa och miljö." (ordagrant ur Skolverkets Syllabus API, hämtad 2026-12-06).

**Varför iPad:** allt ritas i canvas och CSS, inga externa filer förutom de egna mp3-filerna, en
fråga per skärm utan scroll, tryckytor ≥ 44 px, fungerar med ljudet avstängt eftersom allt också
står skrivet.

## Testplan (mätbara krav)
- Spelbart med bara fingrar: hela rundan går att spela med touch, inga drag, inga hover.
- `scrollHeight - innerHeight = 0` och `scrollWidth - innerWidth = 0` vid 1024×768, 768×1024,
  390×844 och 1440×900.
- Svensk text på elevens nivå, "du" inte "ni", å ä ö överallt.
- Rätt svar → beröm + förklaring; fel svar → ledtråd + nytt försök, aldrig bestraffning.
- Ingen inloggning, ingen reklam, inga länkar ut, ingen tredjepartsanalys utöver kotten.js.
- Fakta kontrollerade: Energimyndigheten (el, belysning, uppvärmning) och Naturvårdsverket
  (avfall, påsar, återvinning); källan står i appen.
- `node verify.cjs` = 0 fel: facit, fakta, 54 röster, ingen `speechSynthesis`, Lgr22-citat ordagrant.

## Validering
Konceptet återanvänder den mekanik som redan är speltestad i den egna appen *Stadens vatten*
(15 frågor, tre nivåer, mp3-röst, två försök) och byter innehåll till ett kunskapskrav som ingen
av fleetens appar tränar (TK.4-6.1.3, 0 träffar i REGISTER.md före denna app). Riskerna är därför
kända: textmängd per fråga (hållen kort), scenritning (tre enkla scener) och rösttäckning
(genereras ur data.js, verifieras av verify.cjs). Bedömning: go.
