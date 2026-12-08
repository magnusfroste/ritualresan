# Ritualresan

Religionskunskap åk 4–6. Heliga platser, ritualer och levnadsregler i kristendom, islam och
judendom (Lgr22 RE.4-6.1.2 och RE.4-6.1.3).

Statisk app: `index.html`, `styles.css`, `app.js`, `data.js` och `ljud/`. Allt ritas i canvas;
rösten är förinspelad mp3 (röst: omni), ingen talsyntes.

- `python3 -m http.server` i `public/` ger en lokal kopia.
- `node verify.cjs` kontrollerar facit, fakta, Lgr22-citat och rösttäckning.
- `python3 mp3.py` (kräver `SHIPHOLM_API_KEY`) bygger om alla mp3:or och `lines.js`.
- `python3 gor_ikon.py` ritar om ikonerna.

Källor: Lgr22, Skolverkets kursplan för religionskunskap åk 4–6.
