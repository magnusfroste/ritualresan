# Teknikvalet

Statisk skolapp: teknikval och deras konsekvenser — eleven jämför tekniska lösningar och väger
för- och nackdelar för människa och miljö. Teknik åk 4–6, Lgr22 TK.4-6.1.3.

- `public/` – appen (index.html, styles.css, app.js, data.js, ikoner, `ljud/` med mp3 + lines.js + rosten.js)
- `public/data.js` – all text appen säger, inklusive frågor och förklaringar; `mp3.py` läser samma fil
- `mp3.py` – genererar röst (omni via Shipholms rösttjänst) för varje mening
- `gor_ikon.py` – ritar ikonerna (pil upp och pil ner, grön botten)
- `verify.cjs` – `node verify.cjs`: facit, fakta, rösttäckning, inget `speechSynthesis`, Lgr22-citat
- `Dockerfile` + `deploy/nginx.conf` – nginx serverar `public/`

Publicerad på https://teknikvalet.shipholm.dev/
