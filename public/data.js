/* Ritualresan – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 RE.4-6.1.2 och RE.4-6.1.3. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Heliga platser',
      scen: 'plats',
      intro: 'Nivå 1. Heliga platser. Judar, kristna och muslimer har olika hus och platser där de ber. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Läs frågan en gång till och tänk på vilken religion det handlar om.',
      uppgifter: [
        { q: 'Vilken byggnad är judarnas hus för bön och för läsning ur Toran?',
          svar: ['Synagogan', 'Moskén', 'Kyrkan'],
          ratt: 0,
          bra: 'Rätt! Synagogan är judarnas hus för bön och för läsning ur Toran. Moskén är muslimernas bönehus och kyrkan är de kristnas.',
          fel2: 'Synagogan. Där ber judar och läser ur Toran, ofta ur en skrivrulle.' },
        { q: 'Klagomuren i Jerusalem är en helig plats. Inom vilken religion?',
          svar: ['Judendomen', 'Kristendomen', 'Islam'],
          ratt: 0,
          bra: 'Rätt! Klagomuren är det som är kvar av det andra templet, som romarna förstörde år 70. Judar ber vid muren och stoppar lappar med böner i springorna.',
          fel2: 'Judendomen. Muren är kvar efter templet i Jerusalem, och judar ber vid den.' },
        { q: 'Muslimer i hela världen ber i riktning mot en byggnad i Mekka. Vad heter den?',
          svar: ['Kaba', 'Klagomuren', 'Peterskyrkan'],
          ratt: 0,
          bra: 'Rätt! Kaba står inne i den stora moskén i Mekka. När muslimer ber vänder de sig mot den, var i världen de än befinner sig.',
          fel2: 'Kaba. Den står i Mekka, och muslimer vänder sig mot den när de ber.' },
        { q: 'Varför tar man av sig skorna innan man går in i en moské?',
          svar: ['För att rummet är heligt och man ska vara ren', 'För att skorna kan bli stulna', 'För att det är förbjudet att gå med skor utomhus'],
          ratt: 0,
          bra: 'Rätt! Moskén är ett heligt rum. Man tvättar händer och ansikte och tar av sig skorna för att vara ren, och vid ingången finns hyllor för skorna.',
          fel2: 'För att rummet är heligt. Man tvättar sig och tar av sig skorna innan man går in.' },
        { q: 'En byggnad har ett torn, ett kors högst upp och bänkar att sitta på. Vems hus är det?',
          svar: ['De kristnas kyrka', 'Judarnas synagoga', 'Muslimernas moské'],
          ratt: 0,
          bra: 'Rätt! Korset och tornet hör till kyrkan, de kristnas hus. I synagogan finns ingen bild av Gud, och i moskén sitter man inte i bänkar utan ber sida vid sida på mattor.',
          fel2: 'De kristnas kyrka. Korset högst upp visar att det är en kyrka.' }
      ]
    },
    {
      namn: 'Ritualer',
      scen: 'ritual',
      intro: 'Nivå 2. Ritualer och högtider. En ritual är något man gör på samma sätt varje gång. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på vilken högtid eller ritual frågan handlar om.',
      uppgifter: [
        { q: 'Under ramadan fastar muslimer. Vad betyder det?',
          svar: ['Att man avstår från mat och dryck mellan soluppgång och solnedgång', 'Att man sover hela dagen', 'Att man bara äter kött'],
          ratt: 0,
          bra: 'Rätt! Under ramadan avstår muslimer från mat och dryck från gryning till solnedgång. Varje kväll bryts fastan med en gemensam måltid.',
          fel2: 'Att man avstår från mat och dryck mellan soluppgång och solnedgång. Sedan äter man tillsammans på kvällen.' },
        { q: 'Sabbaten är judarnas vilodag. När börjar den?',
          svar: ['Fredag kväll, när solen går ner', 'Söndag morgon', 'Måndag efter skolan'],
          ratt: 0,
          bra: 'Rätt! Sabbaten börjar fredag kväll och varar till lördag kväll. Då vilar man, tänder två ljus och äter en festmåltid tillsammans.',
          fel2: 'Fredag kväll, när solen går ner. Sabbaten varar sedan till lördag kväll.' },
        { q: 'Vad heter den fest som muslimer firar när ramadan är slut?',
          svar: ['Eid al-fitr', 'Pesach', 'Påsk'],
          ratt: 0,
          bra: 'Rätt! Eid al-fitr är fastans fest. Man ber tillsammans, äter god mat och ger gåvor, särskilt till barn.',
          fel2: 'Eid al-fitr. Det är festen som avslutar fastemånaden ramadan.' },
        { q: 'Pesach är en judisk högtid. Vad minns man då?',
          svar: ['Att judarna lämnade slaveriet i Egypten', 'Att templet byggdes', 'Att Toran skrevs'],
          ratt: 0,
          bra: 'Rätt! Pesach minns uttåget ur Egypten, då judarna enligt berättelsen lämnade slaveriet. Under måltiden berättar man historien och äter osyrat bröd.',
          fel2: 'Att judarna lämnade slaveriet i Egypten. Det berättas vid måltiden under pesach.' },
        { q: 'Nattvarden är en kristen ritual med bröd och vin. När firar man den?',
          svar: ['I gudstjänsten, till minne av Jesu sista måltid', 'Bara på nyårsafton', 'Bara när någon fyller år'],
          ratt: 0,
          bra: 'Rätt! Nattvarden firas i gudstjänsten till minne av Jesu sista måltid med lärjungarna. Brödet och vinet delas bland dem som är där.',
          fel2: 'I gudstjänsten, till minne av Jesu sista måltid. Då delas bröd och vin.' }
      ]
    },
    {
      namn: 'Regler och berättelser',
      scen: 'regel',
      intro: 'Nivå 3. Regler och berättelser. De heliga skrifterna berättar vad man ska tro och hur man ska leva. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på vilken skrift eller vilken regel frågan gäller.',
      uppgifter: [
        { q: 'Kosher är judiska matregler. Vilket är ett exempel?',
          svar: ['Att inte äta fläskkött och inte blanda kött och mjölk', 'Att bara äta grönsaker', 'Att fasta varje fredag'],
          ratt: 0,
          bra: 'Rätt! Enligt kashrut, de judiska matreglerna, äter man inte fläskkött och blandar inte kött och mjölk i samma måltid. Köttet kommer från djur som idisslar och har klövar.',
          fel2: 'Att inte äta fläskkött och inte blanda kött och mjölk. Det är två av de judiska matreglerna.' },
        { q: 'Halal är islams regler för mat. Vad betyder ordet halal?',
          svar: ['Tillåtet', 'Förbjudet', 'Heligt'],
          ratt: 0,
          bra: 'Rätt! Halal betyder tillåtet. Muslimer äter till exempel inte fläskkött, och köttet ska komma från djur som slaktats på rätt sätt.',
          fel2: 'Tillåtet. Halal betyder tillåtet, och det som inte är tillåtet kallas haram.' },
        { q: 'Toran är judendomens heliga skrift. Vad innehåller den?',
          svar: ['De fem Moseböckerna, med regler och berättelser', 'Bara psalmer', 'Berättelser om Muhammed'],
          ratt: 0,
          bra: 'Rätt! Toran är de fem Moseböckerna. Den läses högt i synagogan och rullas ut från en handskriven rulle.',
          fel2: 'De fem Moseböckerna. Toran läses ur en handskriven rulle i synagogan.' },
        { q: 'Koranen är islams heliga skrift. Vad är den för muslimer?',
          svar: ['Guds ord, som förmedlades till Muhammed', 'En samling sagor', 'En historiebok om Mekka'],
          ratt: 0,
          bra: 'Rätt! Muslimer ser Koranen som Guds ord, förmedlade till profeten Muhammed. Den är skriven på arabiska och läses och reciteras på arabiska.',
          fel2: 'Guds ord, som förmedlades till Muhammed. Koranen läses på arabiska.' },
        { q: 'I evangelierna i Bibeln berättar Jesus liknelser. Vad är en liknelse?',
          svar: ['En berättelse från vardagen som förklarar något större', 'En bön som upprepas många gånger', 'En lag som gäller för alla'],
          ratt: 0,
          bra: 'Rätt! En liknelse är en berättelse från vardagen som förklarar något större, som den om den barmhärtige samariten som hjälpte en skadad man vid vägen.',
          fel2: 'En berättelse från vardagen som förklarar något större. Den barmhärtige samariten är en liknelse.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Ritualresan. Läs frågan, lyssna om du vill, och tryck på svaret som stämmer. Ett fel kostar ingenting.',
    klarniva: 'Nivån är klar! Tryck på pilen för nästa nivå.',
    klar: 'Alla nivåer är klara! Du kan nu om heliga platser, ritualer och skrifter i kristendom, islam och judendom.'
  };

  var ANTAL = 0;
  nivaer.forEach(function (n) { ANTAL += n.uppgifter.length; });

  var D = { nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL };
  G.LF = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})();
