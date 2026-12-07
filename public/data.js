/* Teknikvalet – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 TK.4-6.1.3. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Bättre val',
      scen: 'hem',
      intro: 'Nivå 1. Bättre val. Två saker kan göra samma nytta, men på olika sätt. Vilket val är bäst för miljön?',
      fel1: 'Inte riktigt. Tänk på vad saken kostar i el, material och sopor under hela sin livstid, inte bara när du köper den.',
      uppgifter: [
        { q: 'Du ska dricka vatten varje dag på en utflykt. Vilket val är bäst för miljön?',
          svar: ['En flaska som du fyller på hemifrån om och om igen', 'En ny engångsflaska varje dag', 'Två engångsflaskor varje dag, så att det räcker'],
          ratt: 0,
          bra: 'Rätt! En flaska som fylls på används många gånger. Engångsflaskor tillverkas, fraktas och blir sopor efter en enda användning.',
          fel2: 'En flaska som du fyller på hemifrån. Den används om och om igen i stället för att bli sopor varje dag.' },
        { q: 'Den blöta tvätten ska torka. Vad använder minst el?',
          svar: ['Att hänga tvätten på en lina', 'Att köra torktumlaren på hög värme', 'Att köra torktumlaren hela natten'],
          ratt: 0,
          bra: 'Rätt! Torktumlaren är en av hemmets största elförbrukare, för den både värmer och blåser. Tvättlinan använder ingen el alls.',
          fel2: 'Tvättlinan. Torktumlaren värmer och blåser, och det går åt mycket el.' },
        { q: 'Lampan i rummet ska lysa många timmar varje kväll. Vilken lampa ger samma ljus med minst el?',
          svar: ['En LED-lampa', 'En gammaldags glödlampa', 'En halogenlampa'],
          ratt: 0,
          bra: 'Rätt! En LED-lampa ger samma ljus som en gammaldags glödlampa men använder bara en liten del av elen. Den håller också mycket längre.',
          fel2: 'LED-lampan. Den ger samma ljus som glödlampan men drar bara en liten del av elen.' },
        { q: 'Du ska två kilometer till skolan. Vilket val belastar miljön minst?',
          svar: ['Att cykla', 'Att åka bil själv', 'Att bli skjutsad med bil varje dag'],
          ratt: 0,
          bra: 'Rätt! Cykeln drivs av dina ben och släpper inte ut något alls. Bilen släpper ut koldioxid, och på korta sträckor hinner motorn knappt bli varm.',
          fel2: 'Att cykla. Två kilometer är en kort sträcka, och cykeln släpper inte ut något.' },
        { q: 'Du ska handla mat och behöver en påse. Vilket val är bäst om du ska handla många gånger?',
          svar: ['En tygpåse som du tar med varje gång', 'En ny papperspåse varje gång', 'En plastpåse som du slänger efteråt'],
          ratt: 0,
          bra: 'Rätt! En påse som används många gånger slår en påse som bara används en gång. Tygpåsen kräver mer när den tillverkas, så den måste användas många gånger för att löna sig.',
          fel2: 'Tygpåsen som du tar med varje gång. Den används många gånger, och då blir tillverkningen värd sitt pris.' }
      ]
    },
    {
      namn: 'Nackdelen',
      scen: 'energi',
      intro: 'Nivå 2. Nackdelen. All teknik har en baksida, även den som är bra för miljön. Vilken är nackdelen?',
      fel1: 'Inte riktigt. Frågan gäller baksidan av lösningen, inte vad den är bra på.',
      uppgifter: [
        { q: 'Solceller på taket ger ren el. Vad är nackdelen?',
          svar: ['De ger ingen el på natten och mindre på vintern', 'De låter mycket när de arbetar', 'De behöver bensin för att starta'],
          ratt: 0,
          bra: 'Rätt! Solcellerna behöver ljus. På natten ger de ingenting, och på vintern när solen står lågt blir det mindre. Därför behövs annan el också.',
          fel2: 'De ger ingen el på natten. Solcellerna behöver ljus, så på natten står de stilla.' },
        { q: 'Ett vindkraftverk ger ren el. Vad är nackdelen?',
          svar: ['Det låter och syns långt i landskapet', 'Det släpper ut rök när det snurrar', 'Det måste stängas av på dagen'],
          ratt: 0,
          bra: 'Rätt! Vindkraftverket släpper inte ut något, men det låter och det syns långt. Därför diskuteras ofta var verken ska stå.',
          fel2: 'Det låter och syns långt i landskapet. Det är därför många tycker att placeringen är svår.' },
        { q: 'Ett vattenkraftverk ger mycket el. Vad är nackdelen?',
          svar: ['Dammen stoppar fiskar som vandrar i älven', 'Det ger ingen el på vintern', 'Det kräver starkt solsken'],
          ratt: 0,
          bra: 'Rätt! Dammen bromsar vattnet och stänger vägen för fisk som simmar upp för att leka. Många kraftverk bygger därför fiskvägar.',
          fel2: 'Dammen stoppar fiskarna. Därför bygger man fiskvägar förbi kraftverken.' },
        { q: 'En elbil släpper inte ut avgaser när den kör. Vad är nackdelen?',
          svar: ['Batteriet kräver metaller som bryts i gruvor', 'Den kan inte köras i regn', 'Den låter mer än en bensinbil'],
          ratt: 0,
          bra: 'Rätt! Batteriet innehåller metaller som lithium och kobolt, och gruvorna påverkar mark och vatten där de ligger. Elbilen låter dessutom mindre, inte mer.',
          fel2: 'Batteriet kräver metaller från gruvor. Det är elbilens största baksida.' },
        { q: 'Papper som lämnas till återvinning blir nytt papper. Vad är nackdelen?',
          svar: ['Det går åt energi och vatten att göra om papperet', 'Papperet blir giftigt när det återvinns', 'Papperet kan bara återvinnas om det är blött'],
          ratt: 0,
          bra: 'Rätt! Återvinningen sparar träd, men processen kräver energi och vatten. Det bästa är att både spara på papper och återvinna det som blir över.',
          fel2: 'Det går åt energi och vatten. Ändå sparar återvinningen mer än den kostar, för träden behöver inte fällas.' }
      ]
    },
    {
      namn: 'Väg för och nackdel',
      scen: 'vag',
      intro: 'Nivå 3. Väg för och nackdel. Nu gäller det att se båda sidorna av samma val. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Ett bra svar tar med både det som är bra och det som är sämre med lösningen.',
      uppgifter: [
        { q: 'Skolan ska byta alla lampor till LED. Vad stämmer om för- och nackdel?',
          svar: ['De kostar mer att köpa men ger mycket lägre elräkning över tid', 'De är billigare att köpa men drar mer el', 'De ger sämre ljus och måste bytas varje vecka'],
          ratt: 0,
          bra: 'Rätt! LED-lampan är dyrare i butiken, men den drar mindre el och håller länge. Efter en tid har skolan tjänat på bytet.',
          fel2: 'De kostar mer att köpa men ger lägre elräkning. Det är hela poängen med att byta.' },
        { q: 'En familj i Norrland funderar på en elbil. Vad stämmer?',
          svar: ['Den är billig att köra men räckvidden blir kortare i kyla och laddningen tar tid', 'Den går längre i kyla och laddas på en sekund', 'Den kan bara köras på sommaren'],
          ratt: 0,
          bra: 'Rätt! Elbilen är billig per mil, men kylan gör att batteriet räcker kortare och laddningen tar längre tid än att tanka.',
          fel2: 'Billig att köra, men kortare räckvidd i kyla och långsammare laddning. Båda sidorna gäller.' },
        { q: 'Byn får tre vindkraftverk alldeles intill. Vad stämmer?',
          svar: ['Elen blir förnybar men verken låter och förändrar utsikten', 'De ger ingen el men är helt tysta', 'De ger el bara när det regnar'],
          ratt: 0,
          bra: 'Rätt! Vindkraften ger förnybar el, men den som bor nära får ljudet och den förändrade utsikten. Därför är placeringen en svår fråga.',
          fel2: 'Förnybar el, men ljud och förändrad utsikt. Både fördelen och nackdelen finns.' },
        { q: 'Kommunen vill bygga en damm för vattenkraft i älven. Vad stämmer?',
          svar: ['Elen blir förnybar och går att reglera, men fiskarna får svårt att vandra', 'Elen blir dyr och fiskarna mår bättre', 'Dammen ger ingen el på natten'],
          ratt: 0,
          bra: 'Rätt! Vattenkraften kan sättas på och stängas av när elen behövs, vilket är en stor fördel. Men dammen hindrar fisk som vandrar, och mark runt älven förändras.',
          fel2: 'Förnybar och reglerbar el, men fiskvandringen hindras. Det är avvägningen.' },
        { q: 'Ett företag byter från flyg till tåg för sina resor inom Sverige. Vad stämmer?',
          svar: ['Tåget släpper ut mycket mindre per resa men tar längre tid', 'Tåget går snabbare men släpper ut mer', 'Flyget är bättre för miljön eftersom det går högre upp'],
          ratt: 0,
          bra: 'Rätt! Tåget släpper ut mycket mindre per resenär än flyget, men resan tar längre tid. Det är därför valet är en avvägning mellan tid och miljö.',
          fel2: 'Tåget släpper ut mindre men tar längre tid. Det är avvägningen företaget gör.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Teknikvalet. Varje gång vi använder teknik gör vi ett val. Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu kan du väga fördelar mot nackdelar när du väljer teknik.'
  };

  var ANTAL = nivaer.reduce(function (a, n) { return a + n.uppgifter.length; }, 0);
  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL };
})();
