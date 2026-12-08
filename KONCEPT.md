# Ritualresan — heliga platser, ritualer och skrifter (åk 4–6)

**Mål (en sak):** eleven ska kunna känna igen och skilja på heliga platser, ritualer och
levnadsregler i kristendom, islam och judendom, och veta vad de betyder.

**Målgrupp:** åk 4–6 (9–12 år). Religionskunskap.

**Kärnmekanik (touch först):** en fråga, tre kort, ett rätt. Bilden ovanför ritas i koden och
byts per nivå: tre hus (synagoga, moské, kyrka), ritualbordet (ljus, bröd, bönematta) och tre
skrifter (tora-rulle, koran, bibel). Ett fel kostar inget: första felet ger en ledtråd, andra
felet lyser upp rätt svar med en förklaring. Stjärna bara vid rätt på första försöket.

**5-minuterssession:** tre nivåer × fem uppgifter = 15 frågor, ca 4–5 minuter.

**Belöning barnet kan berätta om:** "Jag kan vad Kaba är och varför man tar av sig skorna i
moskén" — och antalet stjärnor av 15.

**Vad barnet lär:** RE.4-6.1.2 (ritualer, religiöst motiverade levnadsregler, heliga platser och
rum i kristendom, islam och judendom) och RE.4-6.1.3 (centrala tankegångar kopplade till dem,
t.ex. som de uttrycks i Bibeln och andra religiösa urkunder). Nivå 1: synagogan, moskén, kyrkan,
Klagomuren, Kaba, skor och renhet. Nivå 2: ramadan och eid al-fitr, sabbaten, pesach, nattvarden.
Nivå 3: kosher/kashrut, halal/haram, Toran, Koranen, liknelserna i evangelierna.

**Lgr22 (ordagrant):**
- RE.4-6.1.2: "Ritualer och religiöst motiverade levnadsregler samt heliga platser och rum i kristendom, islam och judendom."
- RE.4-6.1.3: "Centrala tankegångar med koppling till ritualer, levnadsregler och heliga platser inom kristendom, islam och judendom, till exempel som de uttrycks i berättelser i Bibeln och andra religiösa urkunder."

**Varför iPad:** allt ryms på en skärm, tre stora kort (≥72 px höga), inget att dra, ingen text
att scrolla, frågan läses upp med förinspelad röst och står också skriven (muterade klassrum).
Bilderna är föremål och byggnader, aldrig människor; ingen religion framställs som bättre.

**Källor:** Lgr22 / Skolverkets kursplan religionskunskap åk 4–6. Faktapåståenden kontrolleras i
`verify.cjs` mot en handskriven facitlista.

## Testplan (mätbara krav)
1. `node verify.cjs` → 0 fel: 15 uppgifter, facit stämmer rad för rad, alla repliker har mp3,
   0 `speechSynthesis`, båda Lgr22-citaten ordagrant.
2. 1024×768, 768×1024, 390×844, 1440×900: `scrollHeight-innerHeight == 0` och
   `scrollWidth-innerWidth == 0` efter att startskärmen stängts.
3. Alla svarsknappar ≥ 44 px i båda riktningarna; canvas ritad (distinkta färger > 150).
4. En hel session spelas med `Input.dispatchTouchEvent`: 15 frågor, stjärnor räknas, dialog vid
   nivåslut, omstart fungerar.
5. Skärmdump 1200×900 (4:3) av ett spelmoment utan pålägg → kortbild.
6. Kottens hörn: inget legibelt i 80×80 px, mätt på start, mitt i spel och slutet.
