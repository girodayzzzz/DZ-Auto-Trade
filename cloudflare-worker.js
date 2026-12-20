const PRODUCTS_KEY = 'products';
const CATEGORIES_KEY = 'categories';
const ORDERS_PREFIX = 'orders:';
const WEBHOOK_EVENTS_PREFIX = 'stripe-events:';
const DEFAULT_PRODUCTS = {
  "products": [
    {
      "name": "AMC glava motorja VW, Škoda in Audi 1.6 TDI",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Nova glava motorja AMC za vozila z motorjem 1.6 TDI.",
      "price": "1.503,99 €",
      "badge": "Avto del",
      "sku": "DZ-ND01",
      "partNumber": "908739",
      "brand": "AMC",
      "compatibility": "VW Golf VII 1.6 TDI, VW Golf VII Variant 1.6 TDI, VW Golf Sportsvan VII 1.6 TDI, Škoda Octavia III 1.6 TDI, Škoda Octavia III Combi 1.6 TDI, VW Touran 1.6 TDI, VW Passat B8 1.6 TDI, VW Passat B8 Variant 1.6 TDI, Audi A3 1.6 TDI, Audi A3 Sportback 1.6 TDI in VW Golf VI",
      "orderNote": "Številka dela: 908739. Pred naročilom priporočamo preverjanje ustreznosti dela po VIN številki vozila.",
      "checkoutAmount": 150399,
      "searchTerms": "AMC 908739 glava motorja 1.6 TDI VW Golf VI VII Variant Sportsvan Touran Passat B8 Audi A3 Sportback Škoda Octavia III Combi",
      "image": "images/products/908739_001.jpg",
      "imageAlt": "Nova AMC glava motorja, številka dela 908739",
      "theme": "linear-gradient(135deg, #334155, #0f172a)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "BREMBO zavorni disk AUDI A3 03–12; A3 12–; VW GOLF VI 7–13; VII 12–",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Nov zavorni disk BREMBO za izbrane modele Audi A3 ter Volkswagen Golf VI in VII.",
      "price": "58,16 €",
      "badge": "Avto del",
      "sku": "DZ-N02",
      "partNumber": "08.B413.11",
      "brand": "BREMBO",
      "compatibility": "Audi A3 2003–2012, Audi A3 od 2012, VW Golf VI 2007–2013 in VW Golf VII od 2012",
      "orderNote": "Številka dela: 08.B413.11. Pred naročilom priporočamo preverjanje ustreznosti dela po VIN številki vozila.",
      "checkoutAmount": 5816,
      "searchTerms": "BREMBO 08.B413.11 zavorni disk Audi A3 2003 2012 VW Golf VI 2007 2013 Golf VII",
      "image": "images/products/slika.jpg",
      "imageAlt": "BREMBO zavorni disk, številka dela 08.B413.11",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "MANN FILTER OLJA AUD, SEA, ŠKO, VW GOLF VII TDI 11/12–",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Nov oljni filter MANN-FILTER za izbrane modele Audi, SEAT, Škoda in Volkswagen Golf VII TDI od 11/2012.",
      "price": "14,46 €",
      "badge": "Avto del",
      "sku": "DZ-N03",
      "partNumber": "HU7020Z",
      "brand": "MANN-FILTER",
      "compatibility": "Audi, SEAT, Škoda in VW Golf VII TDI od 11/2012",
      "orderNote": "Številka izdelka: HU7020Z. Pred naročilom priporočamo preverjanje ustreznosti dela po VIN številki vozila.",
      "checkoutAmount": 1446,
      "searchTerms": "MANN-FILTER HU7020Z filter olja oljni filter Audi Seat Škoda VW Golf VII TDI 11 2012",
      "image": "images/products/slikafiltra567627.jpg",
      "requestedImage": "images/products/slikafiltra567627.jpg",
      "imageAlt": "MANN-FILTER oljni filter HU7020Z",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "NRF hladilnik gretja – izmenjevalnik toplote – ogrevanje notranjega prostora",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Nov NRF hladilnik gretja oziroma izmenjevalnik toplote za ogrevanje notranjega prostora izbranih vozil VW in Škoda.",
      "price": "85,52 €",
      "badge": "Avto del",
      "sku": "DZ-N04",
      "partNumber": "54342",
      "brand": "NRF",
      "compatibility": "VW Golf VII 1.6 TDI, VW Golf VII Variant 1.6 TDI, Škoda Octavia III Combi 1.6 TDI, Škoda Octavia III 1.6 TDI, VW Passat Variant 2.0 TDI, VW Passat 2.0 TDI, Škoda Octavia III Combi 2.0 TDI, Škoda Octavia III Combi 2.0 TDI RS, VW Golf VII Variant 2.0 TDI in VW Tiguan 2.0",
      "orderNote": "Številka dela: 54342. Pred naročilom priporočamo preverjanje ustreznosti dela po VIN številki vozila.",
      "checkoutAmount": 8552,
      "searchTerms": "NRF 54342 hladilnik gretja izmenjevalnik toplote ogrevanje VW Golf VII Variant Passat Tiguan Škoda Octavia III Combi TDI RS",
      "image": "images/products/238882slika.jpg",
      "requestedImage": "images/products/238882slika.jpg",
      "imageAlt": "NRF hladilnik gretja, številka dela 54342",
      "theme": "linear-gradient(135deg, #2563eb, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Čep za dolivanje olja EPOIL07",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "EPOIL07 Pokrovček za dolivanje olja\n\nPokrovček za dolivanje olja se uporablja za varno zapiranje odprtine za dolivanje motornega olja. Ščiti mazalni sistem pred umazanijo, vlago in uhajanjem olja ter ohranja ustrezen tlak in čistočo znotraj pokrova ventilov.\n\nIzdelek podjetja EinParts Automotive je visokokakovostna zamenjava za originalni del. Izdelan je iz trpežnega materiala, odpornega na visoke temperature in motorna olja. Zagotavlja popolno tesnjenje in hitro ročno namestitev – brez uporabe orodja.\n\nTehnične specifikacije:\n- Vrsta dela: Pokrovček za dolivanje olja\n- Material: Plastika, odporna na olja in visoke temperature\n- Barva: Črna\n- Namestitev: Plug&Play – ročna namestitev brez orodja\n- Vrsta motorja: Bencin, LPG in dizel\n- Prostornina motorja: Citroën / Peugeot / Fiat: 2,2 L (HDi / Multijet – dizel); Ford: od 1,0 L do 3,2 L (bencin, LPG, dizel)\n- Količina v kompletu: 1 kos\n\nNamenjeno za:\n- CITROEN JUMPER Bus (250_) 2006–DANES\n- CITROEN JUMPER Van (250_) 2006–DANES\n- CITROEN JUMPER Platform / Chassis (250_) 2006–DANES\n- FIAT DUCATO Bus (250_, 290_) 2006–DANES\n- FIAT DUCATO Van (250_, 290_) 2006–DANES\n- FIAT DUCATO Platform / Chassis (250_, 290_) 2006–DANES\n- FORD C-MAX (DM2) 2007–2010\n- FORD C-MAX II (DXA/CB7, DXA/CEU) 2010–2019\n- FORD ECOSPORT 2013–DANES\n- FORD FIESTA V (JH_, JD_) 2001–2008\n- FORD FIESTA VI (CB1, CCN) 2008–2017\n- FORD FOCUS I (DAW, DBW, DFW, DNW) 1998–2004\n- FORD FOCUS II (DA_, HCP, DP, DS) 2004–2011\n- FORD FOCUS III (DYB, DEB, DPB, DJB) 2011–2018\n- FORD FOCUS C-MAX (DM2) 2003–2007\n- FORD FUSION (JU_) 2002–2012\n- FORD GALAXY II (WA6) 2006–2015\n- FORD KA (RB_) 1996–2008\n- FORD MONDEO III (B4Y, B5Y, BWY) 2000–2007\n- FORD MONDEO IV (BA7) 2007–2015\n- FORD MONDEO V (CE, CF) 2015–DANES\n- FORD PUMA (EC_) 1997–2002\n- FORD RANGER (TKE) 2011–DANES\n- FORD S-MAX (WA6) 2006–2014\n- FORD TOURNEO CONNECT / GRAND TOURNEO CONNECT (V408) 2013–DANES\n- FORD TRANSIT Bus (FD_, FB_, FS_, FZ_, FC_) 2006–2014\n- FORD TRANSIT Van (FA_) 2006–2014\n- FORD TRANSIT Platform / Chassis (FM_, FN_) 2006–2014\n- FORD TRANSIT (V363) 2013–DANES\n- FORD TRANSIT CONNECT (V408) 2013–DANES\n- FORD TRANSIT COURIER (V362) 2014–DANES\n- PEUGEOT BOXER Bus (250_) 2006–DANES\n- PEUGEOT BOXER Van (250_) 2006–DANES\n- PEUGEOT BOXER Platform / Chassis (250_) 2006–DANES\n\nOpomba:\nUstreza samo motorjem Citroën / Peugeot / Fiat 2,2 L (HDi / Multijet – dizel) ter Ford od 1,0 L do 3,2 L (bencin, LPG in dizel). Preverite oznako in prostornino motorja!\n\nOE številke:\n- CITROËN: 1180.R1\n- FIAT: 1135010, 9662149180, YS4G6766AA\n- FORD: 1135010, YS4G6766AA\n- LANCIA: 1135010, 9662149180\n- OPEL: YS4G6766AA\n- PEUGEOT: 1180R1\n\nNadomestne številke:\n- IMPERGOM: 43039\n- JAPANPARTS: KO-004\n- JAPKO: 147004",
      "price": "6,99 €",
      "badge": "Avto del",
      "sku": "DZ-N05",
      "partNumber": "EPOIL07",
      "brand": "EinParts Automotive",
      "compatibility": "Citroën, Peugeot in Fiat 2,2 L HDi/Multijet; Ford 1,0–3,2 L bencin, LPG in dizel – preverite oznako in prostornino motorja",
      "orderNote": "Pred naročilom preverite oznako in prostornino motorja. OE: 1180.R1, 1180R1, 1135010, 9662149180, YS4G6766AA.",
      "checkoutAmount": 699,
      "searchTerms": "EPOIL07 čep pokrovček dolivanje olja EinParts 1180.R1 1180R1 1135010 9662149180 YS4G6766AA IMPERGOM 43039 JAPANPARTS KO-004 JAPKO 147004 Citroen Peugeot Fiat Ford Opel Lancia",
      "image": "images/products/oil-filler-plug-epoil07.jpg",
      "images": [
        "images/products/oil-filler-plug-epoil07.jpg",
        "images/products/oil-filler-plug-epoil07 (1).jpg",
        "images/products/oil-filler-plug-epoil07 (2).jpg",
        "images/products/oil-filler-plug-epoil07 (3).jpg"
      ],
      "imageAlt": "Črn pokrovček za dolivanje motornega olja EinParts EPOIL07",
      "theme": "linear-gradient(135deg, #1f2937, #0f172a)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true,
      "regularPrice": "8,99 €"
    },
    {
      "name": "COTTON LED BMW E46 A+B",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "LED obroči (Angel Eyes) za BMW serije 3 E46 z žarometi z lečo, letnik 2001–2005. Komplet oddaja hladno belo svetlobo in je pripravljen za CANBUS.\n\nTehnične karakteristike:\n- Barvna temperatura: 6000 K\n- CANBUS: Da\n- Delovna napetost: 9 V–16 V\n- Vrsta LED: COTTON LED\n- Delovna temperatura: -40 °C do +50 °C\n- Elektromagnetna združljivost: Da\n- Širina: 113 / 119 mm\n- Dolžina: 131 / 146 mm\n- Barva: Hladno bela\n- Stran namestitve: UNIVERZALNO (LEVO/DESNO)\n- Odpornost na udarce: Da\n- Tehnologija: Cotton LED\n- Stopnja zahtevnosti namestitve: Enostavna\n- Embalaža: Škatla\n\nSpecifikacije:\n- Premer večjih obročev: 119 mm / 146 mm\n- Premer manjših obročev: 113 mm / 131 mm\n- Vrsta obročev: LED\n- LED diode: LED COTTON (4 × diode)\n- Barvna temperatura: 6000 K – hladno bela\n- Združljivost s CANBUS: Pripravljeno za CANBUS (brez napak žarnic na OBC)\n- Dodatne informacije: Ne vpliva na radijski sprejem.\n\nVsebina paketa:\n- 4 × LED obroč (2 × večja, 2 × manjša)\n- Modul za samodejni vklop luči\n- Navodila za namestitev\n\nGarancija:\n24 mesecev",
      "price": "72,43 €",
      "badge": "Angel Eyes",
      "sku": "DZ-N06",
      "brand": "EinParts Automotive",
      "compatibility": "BMW serije 3 E46 z žarometi z lečo, letnik 2001–2005",
      "orderNote": "Pred naročilom preverite tip žarometov. Garancija: 24 mesecev.",
      "checkoutAmount": 7243,
      "searchTerms": "COTTON LED BMW E46 A+B Angel Eyes obroči 6000K CANBUS hladno bela 2001 2005",
      "image": "images/products/epr26-ringi-cotton-led-bmw-e46-ab.jpg",
      "images": [
        "images/products/epr26-ringi-cotton-led-bmw-e46-ab.jpg",
        "images/products/epr26-ringi-cotton-led-bmw-e46-ab (1).jpg",
        "images/products/epr26-ringi-cotton-led-bmw-e46-ab (2).jpg",
        "images/products/epr26-ringi-cotton-led-bmw-e46-ab (3).jpg"
      ],
      "imageAlt": "COTTON LED Angel Eyes obroči za BMW serije 3 E46",
      "theme": "linear-gradient(135deg, #dbeafe, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true,
      "regularPrice": "97,62 €"
    },
    {
      "name": "RINGS CCFL EPR02 E36",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "CCFL obroči (Angel Eyes), primerni za BMW serije 3 E36, serije 3 E46, serije 5 E39, serije 7 E38. Komplet oddaja hladno belo svetlobo in je pripravljen za CANBUS.\n\nTehnične karakteristike:\n- Barvna temperatura: 6000 K\n- CANBUS: Da\n- Delovna napetost: 9 V–16 V\n- Delovna temperatura: -40 °C do +50 °C\n- Elektromagnetna združljivost: Da\n- Širina: 113 mm\n- Dolžina: 131 mm\n- Barva: Hladno bela\n- Stran namestitve: UNIVERZALNO (LEVO/DESNO)\n- Odpornost na udarce: Da\n- Tehnologija: CCFL\n- Stopnja zahtevnosti namestitve: Enostavna\n- Embalaža: Škatla\n\nSpecifikacije:\n- Premer večjih obročev: notranji premer 115 mm / zunanji premer 132 mm\n- Premer manjših obročev: –\n- Vrsta obročev: Plinski\n- LED diode: –\n- Barvna temperatura: 6000 K – hladno bela\n- Združljivost s CANBUS: Pripravljeno za CANBUS (brez napak žarnic na OBC)\n- Dodatne informacije: Ne vpliva na radijski in CB-sprejem.\n\nVsebina paketa:\n- 4 × CCFL obroč\n- 2 × inverter\n- Dvostranski lepilni trak\n- Navodila za namestitev\n\nGarancija:\n24 mesecev",
      "price": "54,19 €",
      "regularPrice": "63,29 €",
      "badge": "Angel Eyes",
      "sku": "DZ-N08",
      "partNumber": "EPR02",
      "brand": "EinParts Automotive",
      "compatibility": "BMW serije 3 E36, serije 3 E46, serije 5 E39 in serije 7 E38",
      "orderNote": "Pred naročilom preverite mere in ustreznost obročev za žaromete. Garancija: 24 mesecev.",
      "checkoutAmount": 5419,
      "searchTerms": "EPR02 CCFL Angel Eyes obroči ringi BMW E36 E46 E39 E38 6000K CANBUS DZ-N08",
      "image": "images/products/ringi-ccfl-epr02-e36.jpg",
      "images": [
        "images/products/ringi-ccfl-epr02-e36.jpg",
        "images/products/ringi-ccfl-epr02-e36 (1).jpg",
        "images/products/ringi-ccfl-epr02-e36 (2).jpg",
        "images/products/ringi-ccfl-epr02-e36 (3).jpg",
        "images/products/ringi-ccfl-epr02-e36 (4).jpg"
      ],
      "imageAlt": "CCFL EPR02 Angel Eyes obroči za BMW E36, E46, E39 in E38",
      "theme": "linear-gradient(135deg, #dbeafe, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "EPR24 BMW E46 WITHOUT LENS (1998–2001) BEFORE FL",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "CCFL obroči (Angel Eyes) za BMW serije 3 E46 z žarometi brez leče, letnik 1998–2001, pred prenovo modela. Komplet oddaja hladno belo svetlobo in je pripravljen za CANBUS.\n\nTehnične karakteristike:\n- Barvna temperatura: 6000 K\n- CANBUS: Da\n- Delovna napetost: 9 V–16 V\n- Delovna temperatura: -40 °C do +50 °C\n- Elektromagnetna združljivost: Da\n- Širina: 119 mm\n- Dolžina: 145 mm\n- Barva: Hladno bela\n- Stran namestitve: UNIVERZALNO (LEVO/DESNO)\n- Odpornost na udarce: Da\n- Tehnologija: CCFL\n- Stopnja zahtevnosti namestitve: Enostavna\n- Embalaža: Škatla\n\nSpecifikacije:\n- Premer večjih obročev: –\n- Premer manjših obročev: –\n- Vrsta obročev: Plinski\n- LED diode: –\n- Barvna temperatura: 6000 K – hladno bela\n- Združljivost s CANBUS: Pripravljeno za CANBUS (brez napak žarnic na OBC)\n- Dodatne informacije: Ne vpliva na radijski sprejem.\n\nVsebina paketa:\n- 4 × CCFL obroč\n- 2 × inverter\n- Dvostranski lepilni trak\n- Navodila za namestitev\n\nGarancija:\n24 mesecev",
      "price": "55,12 €",
      "regularPrice": "64,28 €",
      "badge": "Angel Eyes",
      "sku": "DZ-N09",
      "partNumber": "EPR24",
      "brand": "EinParts Automotive",
      "compatibility": "BMW serije 3 E46 z žarometi brez leče, letnik 1998–2001, pred prenovo modela",
      "orderNote": "Pred naročilom preverite tip žarometov. Izdelek je namenjen žarometom brez leče. Garancija: 24 mesecev.",
      "checkoutAmount": 5512,
      "searchTerms": "EPR24 CCFL Angel Eyes obroči ringi BMW E46 brez leče without lens 1998 1999 2000 2001 pred facelift CANBUS DZ-N09",
      "image": "images/products/epr24-ringi-ccfl-bmw-e46-bez-soczewki-1998-2001-przed-faceliftingiem.jpg",
      "images": [
        "images/products/epr24-ringi-ccfl-bmw-e46-bez-soczewki-1998-2001-przed-faceliftingiem.jpg",
        "images/products/epr24-ringi-ccfl-bmw-e46-bez-soczewki-1998-2001-przed-faceliftingiem (1).jpg",
        "images/products/epr24-ringi-ccfl-bmw-e46-bez-soczewki-1998-2001-przed-faceliftingiem (2).jpg",
        "images/products/epr24-ringi-ccfl-bmw-e46-bez-soczewki-1998-2001-przed-faceliftingiem (3).jpg",
        "images/products/epr24-ringi-ccfl-bmw-e46-bez-soczewki-1998-2001-przed-faceliftingiem (4).jpg"
      ],
      "imageAlt": "CCFL EPR24 Angel Eyes obroči za BMW E46 brez leče, letnik 1998–2001",
      "theme": "linear-gradient(135deg, #e0f2fe, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "H7 LONGLIFE BLISTER",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Tehnični podatki:\n- Barvna temperatura: 3000 K\n- Delovna napetost: 9 V–16 V\n- Tip žarnice: H7\n- Delovna temperatura: -40 °C do +50 °C\n- Dovoljeno za uporabo na javnih cestah: Da\n- Svetilnost: 1350 lm\n- Število kosov v kompletu: 1\n- Stopnja zahtevnosti namestitve: Enostavna",
      "price": "6,29 €",
      "regularPrice": "7,29 €",
      "badge": "Avto žarnica",
      "sku": "DZ-N07",
      "checkoutAmount": 629,
      "searchTerms": "H7 LONGLIFE BLISTER žarnica 3000K 1350 lm homologirana javne ceste",
      "image": "images/products/1987301632-h7-longlife-blister.jpg",
      "images": [
        "images/products/1987301632-h7-longlife-blister.jpg",
        "images/products/1987301632-h7-longlife-blister (1).jpg",
        "images/products/1987301632-h7-longlife-blister (2).jpg"
      ],
      "imageAlt": "H7 Longlife avtomobilska žarnica v blister embalaži",
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "CASTROL 5W 30 5L EDGE LL",
      "category": "vse-za-servis-vozila",
      "categoryLabel": "Vse za servis vozila",
      "description": "Castrol Edge 5W30 LL (LongLife) je visokokakovostno sintetično motorno olje, razvito za najnovejše generacije bencinskih in dizelskih motorjev. Olje Castrol 5W30 zagotavlja izjemno zaščito in optimalno zmogljivost, tudi v najzahtevnejših pogojih. Zahvaljujoč napredni tehnologiji Fluid Titanium to olje zmanjšuje trenje in povečuje trdnost oljnega filma, kar prispeva k boljši učinkovitosti motorja in zmanjšanju porabe goriva.\n\nTehnične karakteristike:\n- Viskozitetni razred: 5W-30\n- Vrsta olja: Popolnoma sintetično\n- Specifikacije: ACEA C3, API SP, ILSAC GF-6\n- Tovarniške odobritve: BMW LongLife-04, Mercedes-Benz 229.52, VW 504 00/507 00, Porsche C30\n- Temperaturno območje: Primerno za uporabo pri ekstremno nizkih in visokih temperaturah\n\nUporabnost:\nCastrol Edge LL 5W30 je zasnovano za vozila z razširjenimi intervali menjave olja (LongLife intervali). Castrol 5W 30 je idealno za sodobne motorje z visokimi zahtevami glede zmogljivosti in varčnosti. Uporablja se v vozilih z direktnim vbrizgom goriva, turbopolnilniki in sistemi za zmanjšanje emisij, kot so EGR in katalizatorji.\n\nTovarniške odobritve in združljivost:\nCastrol Edge 5W30 LL je odobreno za številne prestižne blagovne znamke in tipe vozil, vključno z:\n- BMW (LongLife-04)\n- Mercedes-Benz (229.52)\n- Volkswagen, Audi, Škoda, Seat (VW 504 00/507 00)\n- Porsche (C30)\n- Ford (WSS-M2C913-D)\n- Opel (GM-LL-B-025)\n\nZaključek:\nCastrol Edge LL 5W30 je vrhunska izbira za lastnike vozil, ki iščejo maksimalno zaščito motorja, izboljšane zmogljivosti in skladnost s strogimi tovarniškimi standardi. Zahvaljujoč svoji vsestranskosti in odličnim tehničnim lastnostim je to olje Castrol 5W30 primerno za širok spekter sodobnih vozil, od družinskih avtomobilov do visokozmogljivih športnih modelov.\n\nRazvrstitev nevarnosti po zakonu o kemikalijah:\nH302 Zdravju škodljivo pri zaužitju.\nH317 Lahko povzroči alergijski odziv kože.",
      "price": "67,04 €",
      "regularPrice": "73,27 €",
      "badge": "Motorno olje",
      "sku": "DZ-OP01",
      "brand": "Castrol",
      "compatibility": "Sodobni bencinski in dizelski motorji z zahtevanimi specifikacijami in odobritvami",
      "orderNote": "Pred uporabo preverite zahtevano specifikacijo motornega olja v navodilih proizvajalca vozila.",
      "checkoutAmount": 6704,
      "searchTerms": "Castrol Edge LL LongLife 5W30 5W-30 5L motorno olje ACEA C3 API SP VW 504 00 507 00 BMW LL-04 Mercedes 229.52 Porsche C30",
      "image": "images/products/MOTORNO-OLJE-CASTROL-EDGE-LL-5L-5W-30-a.jpg",
      "imageAlt": "Motorno olje Castrol Edge 5W-30 LL v 5-litrski embalaži",
      "theme": "linear-gradient(135deg, #15803d, #b91c1c)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "CarPro Iron.X 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Čistilo za zračno rjo in kovinske delce na laku ter platiščih.",
      "price": "13,69 €",
      "regularPrice": "",
      "supplierPrice": "11,98 €",
      "badge": "Dekontaminacija",
      "sku": "DZ-CP01",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "purchaseUrl": "https://www.operi-avto.si/cistila-za-zracno-rjo/940-iron-x-univerzalno-cistilno-sredstvo.html",
      "brand": "CarPro",
      "compatibility": "univerzalno za nego vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "checkoutAmount": 1369,
      "featured": true,
      "searchTerms": "iron x ironx zračna rja kovinski delci platišča carpro",
      "image": "images/products/iron-x-univerzalno-cistilno-sredstvo.jpg",
      "imageAlt": "CarPro Iron.X 500ml",
      "theme": "linear-gradient(135deg, #991b1b, #0f172a)",
      "cartEnabled": true
    },
    {
      "name": "CarPro TarX 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Sredstvo za odstranjevanje katrana, smole in ostankov lepil z vozila.",
      "price": "17,95 €",
      "regularPrice": "",
      "supplierPrice": "14,36 €",
      "badge": "Katranska umazanija",
      "sku": "DZ-CP02",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "purchaseUrl": "https://www.operi-avto.si/odstranjevanje-smole-in-lepil/1125-carpro-tar-x-500ml.html",
      "brand": "CarPro",
      "compatibility": "univerzalno za nego vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "checkoutAmount": 1795,
      "featured": true,
      "searchTerms": "tarx tar x katran smola lepilo carpro detailing",
      "image": "images/products/carpro-tar-x-500ml.avif",
      "imageAlt": "CarPro TarX 500ml",
      "theme": "linear-gradient(135deg, #9a3412, #111827)",
      "cartEnabled": true
    },
    {
      "name": "ValetPRO Bilberry Wheel Cleaner 5L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Bilberry Wheel Cleaner je učinkovito alkalno čistilo za vse vrste platišč. Odlično odstranjuje vse vrste umazanij ter tudi lažje zapečen zavorni prah. Čistilo se lahko uporablja tudi za odstranjevanje starih voskov in premazov. Sredstvo je koncentrirano in ga je pred uporabo potrebno zredčiti z vodo.\n\nNavodila za uporabo:\nSredstvo pred uporabo zredčite z vodo v razmerju od 1:3 do 1:10, odvisno od umazanije. Platišče sperite z vodo in nanj napršite Bilberry. Pustite nekaj časa, da čistilo začne delovati ter nato površino sperite z vodo. Za bolj umazana platišča priporočamo uporabo krtače, gobe ali čopiča.\n\nVarnostni napotki:\nVsebuje: Natrijev hidroksid; alkohol etoksilirani. Nevarno: H314 Povzroča hude opekline kože in poškodbe oči. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati razpršila. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P301+330+331 PRI ZAUŽITJU: izprati usta. NE izzvati bruhanja. P303+361+353: PRI STIKU S KOŽO (ali lasmi): takoj odstraniti/sleči vsa kontaminirana oblačila. Izprati kožo z vodo/prho. P304+340: PRI VDIHAVANJU: prenesti žrtev na svež zrak in jo pustiti počivati v položaju, ki olajša dihanje. P305+351+338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P315 Takoj poiščite zdravniško pomoč/oskrbo. P405 Hraniti zaklenjeno. Sestavine po Uredbi o detergentih EC 648/2004 < 5%: anionske površinsko aktivne snovi, < 5% amfoterne površinsko aktivne snovi, 5% - <15% ne ionske površinsko aktivne snovi.",
      "price": "35,99 €",
      "regularPrice": "36,97 €",
      "supplierPrice": "29,58 €",
      "badge": "Platišča",
      "sku": "DZ-CP03",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "ValetPRO",
      "compatibility": "univerzalno za nego vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "checkoutAmount": 3599,
      "featured": true,
      "searchTerms": "bilberry wheel cleaner platišča valetpro koncentrat alkalno čistilo zavorni prah voski premazi",
      "image": "images/products/bilberry-wheel-cleaner-5l.avif",
      "imageAlt": "ValetPRO Bilberry Wheel Cleaner 5L",
      "theme": "linear-gradient(135deg, #1e3a8a, #0f172a)",
      "cartEnabled": true
    },
    {
      "name": "Gyeon Q2M Iron Redifined 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Gyeon Q2M Iron je eden izmed najučinkovitejših in najhitrejše delujočih odstranjevalcev kovinskih delcev na trgu. Izdelek je bil razvit posebej za odstranjevanje kontaminacije iz vozil kot je zavorni prah in ostali kovinski delci. Zaradi enostavne uporabe je izjemno priljubljen pri profesionalnih uporabnikih in entuziastih. Q2M Iron reagira izjemno hitro, kovinski delec spremeni v vodno topljiv kompleks, katerega enostavno sperete. Čistilo vsebuje indikator delovanja, ob stiku s kovinskim delcem se obarva rdeče. Sredstvo je pH nevtralno zato je popolnoma varno za uporabo na vseh površinah, tudi najobčutljivejših in poliranih platiščih. Q2M Iron lahko uporabljate na barvanih površinah, platiščih, steklih, in ostalih materialih. Ne povzroča poškodb na tesnilih ali kabrio strehah.\n\nPrednosti:\n- Enostaven in varen odstranjevalec kovinskih delcev\n- Gelasta formula omogoča boljši oprijem in daljši čas delovanja\n- Indikator delovanja, ob stiku z kovinskim delcem se obarva rdeče\n- Raztaplja kovinske delce, katere enostavno sperete z vozila\n- pH nevtralna formula je popolnoma varna za uporabo na barvi, kovinah, steklu ali plastikah\n- Vsebuje čistila, ki pospešijo čistilni proces\n- Prijetnejši vonj, kot konkurenčni izdelki\n\nNavodila za uporabo:\nPred uporabo se prepričajte, da je površina popolnoma ohlajena. Nanesite sredstvo na površino in pustite delovati 2-4 minute. Sredstvo se ob stiku z kontaminacijo obarva rdeče. Za odstranjevanje težje umazanije si lahko pomagate tudi z gobo ali krtačo. Površino nato dobro sperite z vodo.\n\nVarnostni napotki:\nVsebuje: Amonijev merkaptoacetat; metanol\nPozor: H302 Zdravju škodljivo pri zaužitju. H315 Povzroča draženje kože. H317 Lahko povzroči alergijski odziv kože. H319 Povzroča hudo draženje oči. H371 Lahko škoduje organom. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati prahu/dima/plina/meglice/hlapov/razpršila. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P405 Hraniti zaklenjeno. P501 Odstranjevanje odpadnih snovi v skladu uradnimi predpisi.",
      "price": "13,99 €",
      "regularPrice": "14,97 €",
      "supplierPrice": "11,23 €",
      "badge": "Dekontaminacija",
      "sku": "DZ-CP04",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "purchaseUrl": "https://www.operi-avto.si/cistila-za-zracno-rjo/2116-gyeon-q2m-iron-redifined-500ml.html",
      "brand": "Gyeon",
      "compatibility": "barvane površine, platišča, stekla, kovine in plastike",
      "orderNote": "pH-nevtralno čistilo za odstranjevanje kovinskih delcev z indikatorjem delovanja.",
      "checkoutEnabled": true,
      "checkoutAmount": 1399,
      "featured": false,
      "searchTerms": "gyeon q2m iron redifined redefined 500ml zračna rja kovinski delci zavorni prah platišča ph nevtralno dekontaminacija indikator rdeče",
      "image": "images/products/gyeon-q2m-iron-redifined-500ml.avif",
      "imageAlt": "Gyeon Q2M Iron Redifined 500ml",
      "theme": "linear-gradient(135deg, #b91c1c, #111827)",
      "cartEnabled": true
    },
    {
      "name": "KochChemie The Finisher Magic Shampoo 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "The Finisher Magic Shampoo je visoko napreden šampon za ročno pranje vozil, kateri združuje odlično čistilno moč ter dolgoročno zaščito v le enem koraku. Ne odstranjuje predhodno nanešenih voskov ali sealantov. Unikatna kombinacija sestavin za seboj pušča dolgotrajen zaščitni sloj in hidrofobno površino.\n\nPrednosti:\n- visok sijaj vozila po pranju\n- dolgotrajna zaščita laka le s pranjem\n- nano zaščitni delci\n\nNavodila za uporabo:\nZmešajte cca. 50ml šampona (5 zamaškov) z 10L tople vode. Vozilo operite od strehe navzdol ter sperite z cevjo ali visokozlačnim čistilcem. Vozilo do suhega obrišite z namensko krpo. Za lažje sušenje priporočamo uporabo sredstva KochChemie Allround Quick Shine, kateri zagotavlja dodaten sijaj in gladkost laka ter preprečuje nastanek prask med brisanjem.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 – Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo. Sestavine po Uredbi o detergentih EC 648/2004 < 5%: kationsko površinsko aktivne snovi, 5-15% amfoterne površinsko aktivne snovi, ne ionske površinsko aktivne snovi, parfumi, linalol, benzisotiazolinon",
      "price": "13,97 €",
      "badge": "Šampon",
      "sku": "DZ-CP06",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "KochChemie",
      "compatibility": "ročno pranje vozil, lakirane površine in predhodno zaščitena vozila",
      "orderNote": "500 ml; šampon za ročno pranje z dolgotrajnim zaščitnim in hidrofobnim učinkom.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1397,
      "featured": false,
      "searchTerms": "kochchemie koch chemie the finisher magic shampoo 500ml nano magic šampon ročno pranje hidrofobna zaščita sijaj vosek sealant",
      "image": "images/products/kochchemie-nano-magic-shampoo-750ml.avif",
      "imageAlt": "KochChemie The Finisher Magic Shampoo 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)"
    },
    {
      "name": "Wekem Profi razpršilec za topila",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Wekem Profi razpršilec za topila je razpršilka namenjena za prave profesionalce. Izdelan je iz izredno odpornega materiala s tesnili, odpornimi na kisline in topila. Volumen razpršilke je 1000 ml. Izredno primeren za čistilo za zavore.",
      "price": "42,99 €",
      "badge": "Profi razpršilec",
      "sku": "DZ-CP07",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Wekem",
      "compatibility": "za topila, kisline in čistila za zavore",
      "orderNote": "Volumen 1000 ml; primerno za profesionalno uporabo.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 4299,
      "featured": false,
      "searchTerms": "wekem profi razpršilec topila kisline čistilo za zavore 1000 ml profesionalno",
      "image": "images/products/wekem-profi-razprsilec-za-topila-.avif",
      "imageAlt": "Wekem Profi razpršilec za topila 1000 ml",
      "theme": "linear-gradient(135deg, #1d4ed8, #111827)"
    },
    {
      "name": "K2 Akra 750ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Močno koncentrirano sredstvo za čiščenje zamaščenih površin okoli motorja. Aktivne sestavine omogočajo Hitro in učinkovito odstranjuje vse vrste olj, masti in druge nečistoče. Ne povzroča škode tesnilom in drugim elementom. Posebni dodatki varujejo pred korozijo površin. Kljub moči je izredno prijazen do okolja in uporabnika. Lahko ga uporabljamo tudi za čiščenje motornih koles, koles, žarov, strojnih delov,.....\n\nNavodila za uporabo: \nČistilo napršimo na umazano površino. Počakamo nekaj časa, da čistilo deluje in dobro speremo z vodo. Po potrebi zbrišemo še s krpo. Pri čiščenju motorjev vozila priporočamo, da po čiščenju motorni pokrov pustite še nekaj časa odprt, da se dobro posuši. Vodnega curka ne usmeriti direktno v elektronske komponente.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. Vsebuje: D-Glukopiranoza, oligomeri, decil oktil glikozidi; Alkoholi, C12-15, etoksilirani, sulfati, natrijeve soli; Tetranatrijev etilendiaminotetraacetat. Nevarno: H315 Povzroča draženje kože. H318 Povzroča hude poškodbe oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščito za oči/obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "4,97 €",
      "badge": "Motorni prostor",
      "sku": "DZ-CP08",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "K2",
      "compatibility": "motorni prostor, motorna kolesa, kolesa, žari in strojni deli",
      "orderNote": "750 ml; koncentrirano čistilo za zamaščene površine okoli motorja.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 497,
      "featured": false,
      "searchTerms": "k2 akra 750ml motor motorni prostor maščoba olje nečistoče razmaščevalec tesnila korozija motorna kolesa kolesa žari strojni deli",
      "image": "images/products/k2-akra.avif",
      "imageAlt": "K2 Akra 750ml",
      "theme": "linear-gradient(135deg, #16a34a, #111827)"
    },
    {
      "name": "K2 Tar Remover 300ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "K2 Tar Remover je učinkovito in ekonomično sredstvo, ki z lahkoto odstranjuje katran in drevesno smolo iz vozil, pri tem pa ne poškoduje površin. Uporabljamo ga tam kjer ostala sredstva odpovedo. Odlikuje ga enostavna uporaba in izjemen čistilni učinek.\n\nNavodila za uporabo:\nSredstvo pred uporabo dobro pretresemo in napršimo neposredno na madež. Počakamo nekaj časa, da čistilo učinkuje in obrišemo z mehko in čisto krpo. Po čiščenju s K2 Tar Remover-jem priporočamo, da vozilo operete z nevtralnim šamponom za pranje vozil.\n\nVarnostni napotki:\nVsebuje: m-ksilen, p-ksilen, o-ksilen, etilbenzen Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H312+H332 Zdravju škodljivo pri stiku s kožo ali pri vdihavanju. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P260 Ne vdihavati meglice/hlapov/razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "4,97 €",
      "badge": "Katran in smola",
      "sku": "DZ-CP09",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "K2",
      "compatibility": "katran in drevesna smola na zunanjih površinah vozila",
      "orderNote": "300 ml; odstranjevalec katrana in drevesne smole v aerosolu.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 497,
      "featured": false,
      "searchTerms": "k2 tar remover 300ml katran drevesna smola odstranjevalec smole aerosol madeži čistilo zunanjost vozila",
      "image": "images/products/k2-tar-remover-300ml.avif",
      "imageAlt": "K2 Tar Remover 300ml",
      "theme": "linear-gradient(135deg, #334155, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "name": "Deturner Acid Wheel Cleaner 1L",
      "description": "Močno kislo čistilo za odstranjevanje trdovratne umazanije, mineralnih oblog in zavornega prahu s kislinsko odpornih platišč.",
      "price": "15,97 €",
      "regularPrice": "15,97 €",
      "supplierPrice": "11,98 €",
      "badge": "Platišča",
      "sku": "DZ-CP010",
      "brand": "Deturner",
      "compatibility": "kislinsko odporna lakirana platišča",
      "orderNote": "1 L; pred uporabo preverite odpornost površine in upoštevajte navodila proizvajalca.",
      "checkoutAmount": 1597,
      "searchTerms": "Deturner Acid Wheel Cleaner 1L kislo čistilo platišča zavorni prah mineralne obloge",
      "image": "images/products/deturner-acid-wheel-cleaner-1l.avif",
      "imageAlt": "Deturner Acid Wheel Cleaner 1L",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "purchaseUrl": "https://www.operi-avto.si/koncentrirana-sredstva/6116-deturner-acid-wheel-cleaner-1l.html",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "name": "Deturner Expert Line Wheel Cleaner 1000ml",
      "description": "Profesionalno čistilo za redno in temeljito čiščenje platišč ter odstranjevanje cestne umazanije in zavornega prahu.",
      "price": "13,59 €",
      "regularPrice": "13,97 €",
      "supplierPrice": "10,48 €",
      "badge": "Platišča",
      "sku": "DZ-CP011",
      "brand": "Deturner",
      "compatibility": "platišča in profesionalna nega vozil",
      "orderNote": "1000 ml; pred uporabo preverite navodila in združljivost s površino.",
      "checkoutAmount": 1359,
      "searchTerms": "Deturner Expert Line Wheel Cleaner 1000ml čistilo platišča zavorni prah",
      "image": "images/products/deturner-expert-line-wheel-cleaner-1000ml.svg",
      "imageAlt": "Deturner Expert Line Wheel Cleaner 1000ml",
      "theme": "linear-gradient(135deg, #2563eb, #111827)",
      "purchaseUrl": "https://www.operi-avto.si/koncentrirana-sredstva/7650-kopija-od-k2-alot-wheel-cleaner-5kg.html",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "name": "Meguiar's Ultimate All Wheel Cleaner 710ml",
      "description": "Pripravljeno čistilo za temeljito odstranjevanje zavornega prahu in cestne umazanije z avtomobilskih platišč.",
      "price": "19,99 €",
      "regularPrice": "21,97 €",
      "supplierPrice": "14,28 €",
      "badge": "Platišča",
      "sku": "DZ-CP012",
      "brand": "Meguiar's",
      "compatibility": "avtomobilska platišča",
      "orderNote": "710 ml; pripravljeno za uporabo.",
      "checkoutAmount": 1999,
      "searchTerms": "Meguiar's Ultimate All Wheel Cleaner 710ml čistilo platišča zavorni prah",
      "image": "images/products/meguiar-s-ultimate-wheel-cleaner-710ml.avif",
      "imageAlt": "Meguiar's Ultimate All Wheel Cleaner 710ml",
      "theme": "linear-gradient(135deg, #7c3aed, #111827)",
      "purchaseUrl": "https://www.operi-avto.si/pripravljeno-za-uporabo/2997-meguiar-s-ultimate-wheel-cleaner-710ml-070382013097.html",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "name": "Soft99 Iron Terminator 500ml",
      "description": "Čistilo za odstranjevanje kovinskih delcev in zavornega prahu s platišč ter drugih primernih zunanjih površin vozila.",
      "price": "14,97 €",
      "regularPrice": "14,97 €",
      "supplierPrice": "11,23 €",
      "badge": "Dekontaminacija",
      "sku": "DZ-CP013",
      "brand": "Soft99",
      "compatibility": "platišča in primerne zunanje površine vozila",
      "orderNote": "500 ml; čistilo za kovinske delce.",
      "checkoutAmount": 1497,
      "searchTerms": "Soft99 Iron Terminator 500ml kovinski delci zračna rja platišča zavorni prah",
      "image": "images/products/soft99-iron-terminator-500ml-copic.avif",
      "imageAlt": "Soft99 Iron Terminator 500ml",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "purchaseUrl": "https://www.operi-avto.si/cistila-za-zracno-rjo/3035-soft99-iron-terminator-500ml-copic-4975759103332.html",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "name": "Sam's Iron Reactor 500ml",
      "description": "Pripravljeno dekontaminacijsko čistilo za odstranjevanje kovinskih delcev in zavornega prahu z vozila.",
      "price": "14,97 €",
      "regularPrice": "14,97 €",
      "supplierPrice": "11,98 €",
      "badge": "Dekontaminacija",
      "sku": "DZ-CP014",
      "brand": "Sam's",
      "compatibility": "primerne zunanje površine vozila in platišča",
      "orderNote": "500 ml; pripravljeno za uporabo.",
      "checkoutAmount": 1497,
      "searchTerms": "Sam's Iron Reactor 500ml kovinski delci zračna rja platišča zavorni prah",
      "image": "images/products/sam-s-iron-reactor-500ml.avif",
      "imageAlt": "Sam's Iron Reactor 500ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "purchaseUrl": "https://www.operi-avto.si/pripravljeno-za-uporabo/3138-sam-s-iron-reactor-500ml.html",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "name": "K2 Nuta PRO 1L",
      "description": "Profesionalno čistilo za stekla, ogledala in druge steklene površine vozila, namenjeno učinkovitemu odstranjevanju umazanije in mastnih sledi.",
      "price": "7,97 €",
      "regularPrice": "7,97 €",
      "supplierPrice": "5,58 €",
      "badge": "Stekla",
      "sku": "DZ-CP017",
      "brand": "K2",
      "compatibility": "avtomobilska stekla, ogledala in steklene površine",
      "orderNote": "1 L; čistilo za stekla.",
      "checkoutAmount": 797,
      "searchTerms": "K2 Nuta PRO 1L čistilo stekla ogledala mastne sledi profesionalno",
      "image": "images/products/k2-nuta-pro-1l.avif",
      "imageAlt": "K2 Nuta PRO 1L",
      "theme": "linear-gradient(135deg, #0891b2, #111827)",
      "purchaseUrl": "https://www.operi-avto.si/ciscenje-stekel/3923-k2-nuta-pro-1l-5906534017390.html",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Shiny Garage D-Tox 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Shiny Garage D-Tox je močnejše čistilo, namenjeno odstranjevanju zapečenega zavornega prahu in zračne rje z lakiranih površin vozila. Izdelek vsebuje indikator delovanja, ob stiku z kovinskim delcem se obarva rdeče. Kljub njegovi moči je popolnoma varen za uporabo tudi na najobčutljivejših površinah.\n\nNavodila za uporabo:\nČiščenje platišč: Platišče najprej sperite z vodo. Nanesite na platišče ter pustite delovati nekaj trenutkov, dokler se čistilo ne obarva popolnoma rdeče. Pri čiščenju si lahko pomagate tudi s krtačko ali čopičem. Platišče nato še enkrat sperite z vodo, da odstranite vse ostanke čistila.\nČiščenje zračne rje: Vozilo dobro operite in popolnoma posušite. Nanesite čistilo na površino in počakajte, da se obarva rdeče. V primeru trdovratnejše rje priporočamo, da si pri čiščenju pomagate z gobo ali mokro mikro krpo. Vozilo nato še enkrat operite. Sredstvo se na površini ne sme zasušiti.\n\nVarnostni napotki:\nVsebuje: Natrijev merkaptoacetat. Pozor H317 Lahko povzroči alergijski odziv kože. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice /zaščito za oči/zaščito za obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P333 + P313 Če nastopi draženje kože ali se pojavi izpuščaj: poiščite zdravniško pomoč/oskrbo. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine po Uredbi o detergentih EC 648/2004 >5%: neionske površinsko aktivne snovi.",
      "price": "12,59 €",
      "badge": "Dekontaminacija",
      "sku": "DZ-CP015",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Shiny Garage",
      "compatibility": "platišča in lakirane površine vozila",
      "orderNote": "Močnejše čistilo z indikatorjem delovanja; sredstvo se na površini ne sme zasušiti.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1259,
      "featured": false,
      "searchTerms": "shiny garage d-tox dtox 500ml platišča zračna rja zavorni prah kovinski delci indikator rdeče dekontaminacija",
      "image": "images/products/shiny-garage-d-tox-500ml.avif",
      "imageAlt": "Shiny Garage D-Tox 500ml",
      "theme": "linear-gradient(135deg, #b91c1c, #111827)"
    },
    {
      "name": "K2 Roton PRO",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "K2 Roton PRO je profesionalno detailing sredstvo za čiščenje platišč in odstranjevanje kovinskih delcev oziroma zračne rje iz lakiranih površin vozila. pH-nevtralna formula je varna za uporabo na vseh površinah, tudi na poliranih platiščih. Čistilo vsebuje indikator delovanja in se ob stiku s kovinskim delcem obarva rdeče. Deluje hitro in učinkovito, plastenka z merilno skalo omogoča nadzor nad vsebino, kakovostna pršilna glava pa omogoča dve vrsti curka in enakomeren nanos.\n\nNavodila za uporabo:\nSredstvo napršite na suho in ohlajeno površino. Pustite delovati 2–3 minute, da čistilo reagira s kovinskimi delci. V primeru kontaminacije se bo čistilo obarvalo rdeče. Za odstranjevanje trdovratnejših delcev si lahko pomagate z gobo ali krpo. Vozilo dobro sperite in operite s šamponom.\n\nVarnostni napotki:\nVsebuje alkohole C12-14, etoksilirane sulfate, natrijeve soli in natrijev merkaptoacetat. Nevarno: H315 Povzroča draženje kože. H318 Povzroča hude poškodbe oči. H317 Lahko povzroči alergijski odziv kože. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice / zaščito za oči / zaščito za obraz. P264 Po uporabi temeljito umiti roke. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine po Uredbi o detergentih EC 648/2004 (>15%-<30%): neionske površinsko aktivne snovi; parfumi.",
      "price": "13,97 €",
      "badge": "Platišča",
      "sku": "DZ-CP016",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "K2",
      "compatibility": "platišča in lakirane površine vozila",
      "orderNote": "pH-nevtralno čistilo z indikatorjem delovanja.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1397,
      "featured": false,
      "searchTerms": "k2 roton pro platišča zračna rja kovinski delci ph nevtralno detailing indikator rdeče",
      "image": "images/products/k2-roton-pro-1000ml.avif",
      "imageAlt": "K2 Roton PRO čistilo za platišča 1000 ml",
      "theme": "linear-gradient(135deg, #dc2626, #111827)"
    },
    {
      "name": "Meguiar's Perfect Clarity Glass Cleaner 710ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Profesionalno čistilo za stekla z izjemno močjo čiščenja. Deluje protiprašno, s stekla odbija prašne delce zato površina ostane čista dlje časa. Odličen je za odstranjevanje ostankov insektov, drevesne smole, sledi cigaretnega dima, ptičjih iztrebkov in ostale cestne umazanije. Primeren je tako za notranjo kot zunanjo uporabo. Njegova uporaba je zelo preprosta, za seboj pa pušča kristalno jasno površino.\n\nNavodila za uporabo:\nČistilo nanesite direktno na površino in obrišite z namensko mikro krpo za stekla. Krpo nato obrnite na čisto stran ter površino še enkrat prebrišite, da odstranite vse morebitne sledi čistila in umazanije. Po potrebi postopek ponovite.",
      "price": "14,99 €",
      "badge": "Stekla",
      "sku": "DZ-CP021",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Meguiar's",
      "compatibility": "notranja in zunanja avtomobilska stekla",
      "orderNote": "710 ml; profesionalno čistilo za kristalno jasno površino stekel.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1499,
      "featured": false,
      "searchTerms": "meguiar's meguiars perfect clarity glass cleaner stekla insekti smola cigaretni dim ptičji iztrebki cestna umazanija 710ml",
      "image": "images/products/meguiar-s-perfect-clarity-glass-cleaner-710ml.avif",
      "images": [
        "images/products/meguiar-s-perfect-clarity-glass-cleaner-710ml.avif"
      ],
      "imageAlt": "Meguiar's Perfect Clarity Glass Cleaner 710ml",
      "theme": "linear-gradient(135deg, #f59e0b, #111827)"
    },
    {
      "name": "CarPro Clarify 1L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "CarPro Clarify je čistilo za odstranjevanje najtrdovratnejših madežev iz steklenih površin. Ne poškoduje predhodno nanešenih zaščitni premazov niti ne vpliva na njihovo delovanje. Zasnova je za odstranjevanje cestnega filma, maščob, oljnih madežev, prstnih odtisov, kontaminacije in ostale umazanije. Varen je za uporabo tako na zunanjih kot v notranjih površinah.\n\nNavodila za uporabo:\nČistilo nanesite na namensko mikro krpo za stekla kot npr. CarPro Glassfiber. Z vlažno stranjo krpe obrišite steklo, da odstranite večje delce umazanije. Krpo nato obrnite na čisto in suho stran ter površino še enkrat prebrišite, da odstranite vse morebitne ostanke umazanije. Po potrebi postopek ponovite.\n\nVarnostni napotki:\nP402 – Hraniti na suhem. P102 – Hraniti zunaj dosega otrok.",
      "price": "15,39 €",
      "badge": "Stekla",
      "sku": "DZ-CP022",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "CarPro",
      "compatibility": "notranja in zunanja stekla ter steklene površine",
      "orderNote": "1L; čistilo za stekla, varno za predhodno nanešene zaščitne premaze.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1539,
      "featured": false,
      "searchTerms": "carpro clarify 1l 1000ml stekla steklene površine cestni film maščoba oljni madeži prstni odtisi kontaminacija glass cleaner",
      "image": "images/products/carpro-clarify-1000ml.avif",
      "imageAlt": "CarPro Clarify 1L čistilo za stekla",
      "theme": "linear-gradient(135deg, #2563eb, #0f172a)"
    },
    {
      "name": "Carbon Collective Hybrid Glass Cleaner 250ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Carbon Collective Hybrid Glass Cleaner je čistilo za stekla z dodano zaščito. V enem koraku odstranjuje vodne madeže in cestno umazanijo ter za seboj pušča hidrofoben sloj kateri odbija vodo ter poskrbi za varnejšo vožnjo. Učinek odtekanja vode se začne pri cca. 50km/h. Čistilo lahko uporabljate kot samostojno zaščito ali kot sredstvo za vzdrževanje površin zaščitenih s keramičnimi premazi ali sealanti. Čistilo je zelo enonomično, za celotno vozilo porabite le 20-30ml ter izjemno enostavno za uporabo. Za seboj pušča kristalno čisto površino brez madežev. Primeren je le za zunanjo uporabo.\n\nNavodila za uporabo:\nManjšo količino (1-2 pritiska na sprožilec) sredstva napršite direktno na stekleno površino in obrišite s čisto mikro krpo za stekla. Krpo nato obrnite na čisto stran in obrišite vse morebitne ostanke čistila. Svetujemo, da eno uro po nanosu čistila ne uporabljate brisalcev.\n\nVarnostni napotki:\nPozor: P262 – Preprečiti stik z očmi, kožo ali oblačili. P404 – Hraniti v zaprti posodi. P304 + P340 – PRI VDIHAVANJU: prenesti žrtev na svež zrak in jo pustiti počivati v položaju, ki olajša dihanje.",
      "price": "17,69 €",
      "badge": "Stekla",
      "sku": "DZ-CP023",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Carbon Collective",
      "compatibility": "zunanje steklene površine vozila",
      "orderNote": "250 ml; čistilo za stekla z dodano hidrofobno zaščito, primerno le za zunanjo uporabo.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1769,
      "featured": false,
      "searchTerms": "carbon collective hybrid glass cleaner 250ml stekla hidrofobna zaščita vodni madeži cestna umazanija keramični premazi sealanti zunanja uporaba",
      "image": "images/products/carbon-collective-hybrid-glass-cleaner-250ml.avif",
      "imageAlt": "Carbon Collective Hybrid Glass Cleaner 250ml",
      "theme": "linear-gradient(135deg, #0f766e, #0f172a)"
    },
    {
      "name": "Good Stuff Glass Cleaner 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Good Stuff Glass Cleaner je učinkovito čistilno sredstvo prijetnega vonja za steklene površine, ki odstranjuje insekte, silikone in ostalo umazanijo. Sredstvo je že pripravljeno za uporabo in deluje hitro ter učinkovito. Ne pušča nikakršnih sledi. Steklo po uporabi postane kristalno jasno. Unikatne sestavine omogočajo, da hitro izhlapi, kar omogoča enostavnejše čiščenje.\n\nNavodila za uporabo:\nSredstva ne uporabljajte na neposredni sončni svetlobi. Napršite na steklo ali mikro krpo in očistite površino. Obrišite do suhega s suho mikro krpo za stekla ali papirjem. Priporočamo uporabo posebnih krpic za čiščenje stekel.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P280 Nositi zaščitne rokavice. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "price": "8,97 €",
      "badge": "Stekla",
      "sku": "DZ-CP018",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Good Stuff",
      "compatibility": "avtomobilska in druga stekla",
      "orderNote": "500 ml; pripravljeno čistilo za stekla, ki hitro izhlapi in ne pušča sledi.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 897,
      "featured": false,
      "searchTerms": "good stuff glass cleaner 500ml čistilo stekla insekti silikoni brez sledi kristalno čisto hitro izhlapi",
      "image": "images/products/good-stuff-glass-cleaner-500ml.avif",
      "imageAlt": "Good Stuff Glass Cleaner 500ml",
      "theme": "linear-gradient(135deg, #2563eb, #0f172a)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "Angelwax Vision Glass Cleaner 500ml",
      "sku": "DZ-CP019",
      "price": "10,49 €",
      "checkoutAmount": 1049,
      "brand": "Angelwax",
      "description": "Angelwax Vision je učinkovito čistilo za steklene površine, ki odstranjuje insekte, silikone in ostalo kontaminacijo, ki vam zastira pogled med vožnjo. Sredstvo je že pripravljeno za uporabo in deluje hitro ter učinkovito. Ne pušča nikakršnih sledi. Steklo po uporabi postane kristalno jasno. Vision je tudi odlično sredstvo za pripravo površine pred nanosom Angelwax H2GO zaščitnega premaza za stekla. Varen za uporabo na vseh vrstah stekel, tudi zatemnjenih in folijah.\n\nNavodila za uporabo:\nSredstva ne uporabljajte na neposredni sončni svetlobi. Napršite na površino in obrišite do suhega z mikro krpo za stekla ali papirjem.\n\nVarnostni napotki:\nP102 Hraniti izven dosega otrok.",
      "compatibility": "vse vrste stekel, zatemnjena stekla in folije",
      "orderNote": "500 ml; pripravljeno čistilo in priprava pred nanosom Angelwax H2GO.",
      "searchTerms": "angelwax vision glass cleaner 500ml stekla zatemnjena folije h2go insekti silikoni brez sledi",
      "image": "images/products/angelwax-vision-glass-cleaner-500ml.avif",
      "imageAlt": "Angelwax Vision Glass Cleaner 500ml",
      "requestedImage": "images/products/angelwax-vision-glass-cleaner-500ml.avif"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "Chemical Guys Streak Free Window Clean 473ml",
      "sku": "DZ-CP020",
      "price": "16,99 €",
      "checkoutAmount": 1699,
      "brand": "Chemical Guys",
      "description": "Chemical Guys Streak Free Window Cleaner je verjetno najboljše čistilo za stekla na tržišču. Popolnoma enostavno odstrani vse vrste nesnage. Odstranjuje mrčes, ostanke vodnega kamna, atmosferska onesnaženja in drugo umazanijo. Po čiščenju bo steklo popolnoma brez sledi in vidljivost bo odlična.\n\nPrednosti:\n- Očiščena površina je popolnoma brez sledi\n- Izredna moč čiščenja\n- 100 % brez amoniaka – zato je primeren tudi za tonirana stekla\n- 100 % okolju prijazno sredstvo\n- Močno koncentrirano sredstvo (redčimo z destilirano vodo v razmerju 1:3)\n\nNavodila za uporabo:\nSredstvo po potrebi redčimo z vodo. Napršimo na stekla in zbrišemo s posebno krpico za stekla ali s papirjem za brisanje stekla.\n\nVarnostni napotki:\nEUH208 Vsebuje dišavo. Lahko povzroči alergijski odziv. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P301 + P312 + P330 PRI ZAUŽITJU: ob slabem počutju pokličite CENTER ZA ZASTRUPITVE ali zdravnika. Izprati usta. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "compatibility": "avtomobilska in tonirana stekla",
      "orderNote": "473 ml; koncentrat brez amoniaka, priporočeno redčenje 1:3 z destilirano vodo.",
      "searchTerms": "chemical guys streak free window clean cleaner 473ml stekla brez amoniaka tonirana koncentrat 1 3",
      "image": "images/products/chemical-guys-streak-free-window-clean-473ml.avif",
      "imageAlt": "Chemical Guys Streak Free Window Clean 473ml",
      "requestedImage": "images/products/chemical-guys-streak-free-window-clean-473ml.avif"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "K2 Nuta Max 5L",
      "sku": "DZ-CP024",
      "price": "12,97 €",
      "checkoutAmount": 1297,
      "brand": "K2",
      "description": "K2 Nuta Max je univerzalni, ekonomični detergent za čiščenje steklenih površin. Ravno tako je primeren za čiščenje plastike, pohištva in ostalih površin. Deluje protiprašno in ne pušča sledi. Sredstvo je že pripravljeno za uporabo in ga ni potrebno redčiti z vodo. Je prijetno odišavljen.\n\nNavodila za uporabo:\nSredstvo z razpršilko nanesite na površino in obrišite do suhega z mikro krpo za stekla ali papirjem.\n\nVarnostne mere:\nPred uporabo natančno preberite navodila za uporabo. Hraniti izven dosega otrok. Preprečiti stik s kožo in očmi. Če pride v stik z očmi, takoj sprati z obilo vode in poiskati zdravniško pomoč.",
      "compatibility": "steklo, plastika, pohištvo in druge pralne površine",
      "orderNote": "5 L; pripravljeno univerzalno čistilo s protiprašnim učinkom.",
      "searchTerms": "k2 nuta max 5l steklo plastika pohištvo univerzalno čistilo protiprašno brez sledi",
      "image": "images/products/k2-nuta-max-5l.avif",
      "imageAlt": "K2 Nuta Max 5L",
      "requestedImage": "images/products/k2-nuta-max-5l.avif"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "Deturner Hydro Glass Cleaner 500ml",
      "sku": "DZ-CP025",
      "price": "10,97 €",
      "checkoutAmount": 1097,
      "brand": "Deturner",
      "description": "Izjemno kvalitetno čistilo za čiščenje vseh vrst stekel. Odstranjuje najtrdovratnejšo umazanijo, za seboj ne pušča sledi in je hitro hlapljivo. Steklo po čiščenju postane gladko in popolnoma hidrofobno. To pripomore tudi k večji varnosti v cestnem prometu. Ne vsebuje amoniaka.\n\nNavodila za uporabo:\nNanesite čistilo direktno na stekleno površino oz. na mikro krpo za čiščenje stekel. Površino obrišite, da odstranite vse večje delce umazanije. Krpo nato obrnite na suho stran in površino še enkrat obrišite.\n\nVarnostni napotki:\nPozor: H319 – Povzroča hudo draženje oči. P102 – Hraniti zunaj dosega otrok. P103 – Pred uporabo preberite etiketo. P280 – Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 – Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "compatibility": "vse vrste avtomobilskih stekel",
      "orderNote": "500 ml; hitro hlapljivo hidrofobno čistilo brez amoniaka.",
      "searchTerms": "deturner hydro glass cleaner 500ml hidrofobno stekla brez amoniaka hitro hlapljivo brez sledi",
      "image": "images/products/deturner-hydro-glass-cleaner-500ml.avif",
      "imageAlt": "Deturner Hydro Glass Cleaner 500ml",
      "requestedImage": "images/products/deturner-hydro-glass-cleaner-500ml.avif"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "Deturner Hydro Glass Cleaner 5L",
      "sku": "DZ-CP026",
      "price": "32,99 €",
      "checkoutAmount": 3299,
      "brand": "Deturner",
      "description": "Izjemno kvalitetno čistilo za čiščenje vseh vrst stekel. Odstranjuje najtrdovratnejšo umazanijo, za seboj ne pušča sledi in je hitro hlapljivo. Steklo po čiščenju postane gladko in popolnoma hidrofobno. To pripomore tudi k večji varnosti v cestnem prometu. Ne vsebuje amoniaka.\n\nNavodila za uporabo:\nNanesite čistilo direktno na stekleno površino oz. na mikro krpo za čiščenje stekel. Površino obrišite, da odstranite vse večje delce umazanije. Krpo nato obrnite na suho stran in površino še enkrat obrišite.\n\nVarnostni napotki:\nPozor: H319 – Povzroča hudo draženje oči. P102 – Hraniti zunaj dosega otrok. P103 – Pred uporabo preberite etiketo. P280 – Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 – Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "compatibility": "vse vrste avtomobilskih stekel",
      "orderNote": "5 L; hitro hlapljivo hidrofobno čistilo brez amoniaka.",
      "searchTerms": "deturner hydro glass cleaner 5l hidrofobno stekla brez amoniaka hitro hlapljivo brez sledi",
      "image": "images/products/deturner-hydro-glass-cleaner-5l.avif",
      "imageAlt": "Deturner Hydro Glass Cleaner 5L",
      "requestedImage": "images/products/deturner-hydro-glass-cleaner-5l.avif"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "Auto Finesse Caramics Glass Cleaner 500ml",
      "sku": "DZ-CP027",
      "price": "18,89 €",
      "checkoutAmount": 1889,
      "brand": "Auto Finesse",
      "description": "Auto Finesse Caramics Glass Cleaner je najenostavnejši način zaščite stekel. SiO2 delci, kakršne najdete v keramičnih premazih, so integrirani v čistilo za stekla. Tako z vsakim čiščenjem odstranite vso cestno umazanijo in madeže ter poskrbite za svež nanos zaščitnega premaza. Steklo po čiščenju postane kristalno jasno ter odlično odbija vodo. Ta učinek pripomore tudi k boljši varnosti v cestnem prometu. Čistilo je primerno za uporabo tako na nezaščitenih steklih kot tistih, premazanih s keramičnimi premazi ali ostalimi zaščitami.\n\nNavodila za uporabo:\nČistilo vedno nanašajte le na suho steklo. Če je steklo zelo umazano, ga najprej operite s šamponom (npr. Auto Finesse Caramics Enhancing Shampoo). Čistilo pred uporabo dobro pretresite. Nanesite ga direktno na steklo ter takoj obrišite z ustrezno mikro krpo. Krpo nato obrnite na čisto stran in površino še enkrat obrišite, da odstranite vse ostanke čistila.\n\nVarnostni napotki:\nNevarno: H226 – Zelo lahko vnetljiva tekočina in hlapi. H319 – Povzroča hudo draženje oči. H336 – Lahko povzroči zaspanost ali omotico. P102 – Hraniti zunaj dosega otrok. P302 + P352 – PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem.",
      "compatibility": "nezaščitena stekla in stekla s keramičnimi ali drugimi zaščitami",
      "orderNote": "500 ml; SiO2 čistilo in zaščita stekel v enem koraku.",
      "searchTerms": "auto finesse caramics glass cleaner 500ml sio2 keramična zaščita stekla hidrofobno odbija vodo",
      "image": "images/products/auto-finesse-caramics-glass-cleaner-500ml.avif",
      "imageAlt": "Auto Finesse Caramics Glass Cleaner 500ml",
      "requestedImage": "images/products/auto-finesse-caramics-glass-cleaner-500ml.avif"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "badge": "Stekla",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)",
      "name": "Deturner Hydro Glass Cleaner 250ml",
      "sku": "DZ-CP028",
      "price": "6,97 €",
      "checkoutAmount": 697,
      "brand": "Deturner",
      "description": "Izjemno kvalitetno čistilo za čiščenje vseh vrst stekel. Odstranjuje najtrdovratnejšo umazanijo, za seboj ne pušča sledi in je hitro hlapljivo. Steklo po čiščenju postane gladko in popolnoma hidrofobno. To pripomore tudi k večji varnosti v cestnem prometu. Ne vsebuje amoniaka.\n\nNavodila za uporabo:\nNanesite čistilo direktno na stekleno površino oz. na mikro krpo za čiščenje stekel. Površino obrišite, da odstranite vse večje delce umazanije. Krpo nato obrnite na suho stran in površino še enkrat obrišite.\n\nVarnostni napotki:\nPozor: H319 – Povzroča hudo draženje oči. P102 – Hraniti zunaj dosega otrok. P103 – Pred uporabo preberite etiketo. P280 – Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 – Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "compatibility": "vse vrste avtomobilskih stekel",
      "orderNote": "250 ml; hitro hlapljivo hidrofobno čistilo brez amoniaka.",
      "searchTerms": "deturner hydro glass cleaner 250ml hidrofobno stekla brez amoniaka hitro hlapljivo brez sledi",
      "image": "images/products/deturner-hydro-glass-cleaner-250ml.avif",
      "imageAlt": "Deturner Hydro Glass Cleaner 250ml",
      "requestedImage": "images/products/deturner-hydro-glass-cleaner-250ml.avif"
    },
    {
      "name": "Fresso Glass Cleaner 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Fresso predstavlja novo linijo visokokvalitetne avtokozmetike.\n\nGlass Cleaner je čistilo, namenjeno čiščenju vseh avtomobilskih stekel. Odstranjuje zapečene insekte, cestno in drugo umazanijo brez pretiranega drgnjenja. Je varno za uporabo na vseh avtomobilskih steklih, tudi zatemnjenih, saj ne vsebuje amoniaka. Hitro izpari in poskrbi za kristalno čista stekla. Njegov prijeten vonj pa poskrbi za prijetno delo.\n\nNavodila za uporabo:\nSredstvo nanesemo direktno na stekleno površino in dobro zbrišemo z mikro krpo za stekla ali kvalitetnim papirjem. Lahko nanesemo tudi na krpo in zbrišemo. V kolikor gre za zelo umazana stekla, postopek ponovimo. Pri delu priporočamo uporabo zaščitnih rokavic.\n\nVarnostni napotki:\n/",
      "price": "7,69 €",
      "badge": "Stekla",
      "sku": "DZ-CP029",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Fresso",
      "compatibility": "vsa avtomobilska stekla, tudi zatemnjena stekla",
      "orderNote": "500 ml; čistilo za avtomobilska stekla brez amoniaka.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 769,
      "featured": false,
      "searchTerms": "fresso glass cleaner 500ml stekla avtomobilska stekla zatemnjena stekla brez amoniaka insekti cestna umazanija avtokozmetika",
      "image": "images/products/fresso-glass-cleaner-500ml.avif",
      "imageAlt": "Fresso Glass Cleaner 500ml",
      "theme": "linear-gradient(135deg, #0ea5e9, #0f172a)"
    },
    {
      "name": "Onewax Lucidity Glass Cleaner 750ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Onewax Lucidity namensko čistilo za avtomobilska stekla. Brez težav odstranjuje vso umazanijo, ki se nabere na steklih vozil. Odstranjuje zasušene ostanke insektov, maščobe in celo nikotinski film. Varen za uporabo na zunanji in notranji strani stekel. Zaradi svoje hitro hlapljive formule omogoča enostavno in hitro čiščenje brez lis. S svojo inovativno formulo je varen tudi do plastik in gume ob steklih, saj jih ne razbarva ali izsuši.\n\nNavodila za uporabo:\nSredstvo napršite direktno na površino ali ne namensko mikro krpo. Z namensko mikro krpo površino obrišite, da odstranite vse večje delce umazanije. Krpo nato obrnite na čisto stran in steklo dobro prebrišite, da odstranite vse sledi. Po potrebi postopek ponovite.",
      "price": "10,97 €",
      "badge": "Stekla",
      "sku": "DZ-CP030",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Onewax",
      "compatibility": "zunanja in notranja avtomobilska stekla",
      "orderNote": "Hitro hlapljivo čistilo za stekla brez lis; varno za plastiko in gumo ob steklih.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1097,
      "featured": false,
      "searchTerms": "onewax lucidity glass cleaner stekla avtomobilska stekla insekti maščoba nikotin hitro hlapljivo brez lis 750ml",
      "image": "images/products/onewax-lucidity-glass-cleaner-750ml.avif",
      "imageAlt": "Onewax Lucidity Glass Cleaner 750ml",
      "theme": "linear-gradient(135deg, #0ea5e9, #0f172a)"
    },
    {
      "name": "Onewax Lucidity Glass Cleaner 5L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Onewax Lucidity namensko čistilo za avtomobilska stekla. Brez težav odstranjuje vso umazanijo, ki se nabere na steklih vozil. Odstranjuje zasušene ostanke insektov, maščobe in celo nikotinski film. Varen za uporabo na zunanji in notranji strani stekel. Zaradi svoje hitro hlapljive formule omogoča enostavno in hitro čiščenje brez lis. S svojo inovativno formulo je varen tudi do plastik in gume ob steklih, saj jih ne razbarva ali izsuši.\n\nNavodila za uporabo:\nSredstvo napršite direktno na površino ali na namensko mikro krpo. Z namensko mikro krpo površino obrišite, da odstranite vse večje delce umazanije. Krpo nato obrnite na čisto stran in steklo dobro prebrišite, da odstranite vse sledi. Po potrebi postopek ponovite.\n\nVarnostni napotki:\n/",
      "price": "40,97 €",
      "badge": "Stekla",
      "sku": "DZ-CP031",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Onewax",
      "compatibility": "zunanja in notranja avtomobilska stekla",
      "orderNote": "5L; hitro hlapljivo čistilo za stekla brez lis, varno za plastiko in gumo ob steklih.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 4097,
      "featured": false,
      "searchTerms": "onewax lucidity glass cleaner 5l stekla avtomobilska stekla insekti maščoba nikotin hitro hlapljivo brez lis plastika guma",
      "image": "images/products/onewax-lucidity-glass-cleaner-5l.avif",
      "imageAlt": "Onewax Lucidity Glass Cleaner 5L",
      "theme": "linear-gradient(135deg, #0284c7, #0f172a)"
    },
    {
      "name": "Chemical Guys Hydro View Glass Ceramic 473ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Chemical Guys Hydroview ceramic glass Cleaner je moderno sredstvo za čiščenje stekel, katero vsebuje zaščito za stekla. Gre za kombinacijo čistila in keramičnega premaza, ki je izredno enostaven za nanos. V enem koraku z njim stekla očistimo in ob enem še zaščitimo. Znatno izboljša vidljivost v slabih vremenskih pogojih. Unikatne sestavine, katere vsebujejo keramične delce odbijajo vodo in zagotavljajo dobro zaščito stekel. Ravno tako pa omogoča enostavneje čiščenje stekel po predhodnem nanosu sredstva Hydroview. Vrhunsko sredstvo, katero v enem koraku omogoča hitro in enostavno čiščenje stekel brez sledi ter zaščito za stekla v enem.\n\nNavodila za uporabo:\nPred uporabo plastenko dobro pretresemo. Napršimo iz razdalje 15-20 cm direktno na stekla ali na mikro krpo. Čistilo nato z krpo razmažemo po steklu in obrišemo do suhega. V kolikor je potrebno uporabimo še eno suho mikro krpo. V kolikor so stekla zelo umazana priporočamo predhodno čiščenje z namenskim čistilom za stekla.\n\nVarnostni napotki:\nP101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvod. P102 Hraniti zunaj dosega otrok. P301 + P312 PRI ZAUŽITJU: ob slabem počutju pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "price": "31,99 €",
      "badge": "Keramična zaščita stekel",
      "sku": "DZ-CP032",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Chemical Guys",
      "compatibility": "stekla in zunanje steklene površine vozila",
      "orderNote": "473 ml; čistilo in keramična zaščita stekel v enem koraku.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 3199,
      "featured": false,
      "searchTerms": "chemical guys hydro view hydroview glass ceramic stekla keramična zaščita čistilo vidljivost dež 473ml",
      "image": "images/products/chemical-guys-hydro-view-glass-ceramic-473ml.avif",
      "imageAlt": "Chemical Guys Hydro View Glass Ceramic 473ml",
      "theme": "linear-gradient(135deg, #0891b2, #0f172a)"
    },
    {
      "name": "Chemical Guys Honeydew Snow Foam 473ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Chemical Guys Honeydew Snow Foam je prvi super peneči šampon, ki ustvarja nešteto čistilnih mehurčkov. Lahko ga nanašamo ročno ali z uporabo nastavkov za peno oz. penomatov. Po nanosu vozilo prekrije čvrsta pena, ki brez težav razgrajuje umazanijo in trde delce. Honeydew Snow Foam ne poškoduje barve, laka, voskov in ostalih premazov. Po pranju je površina sijoča. Odličen je za uporabo v kombinaciji s penilniki. Je pH-nevtralen in prijetnega vonja po meloni, kar zagotavlja še večji užitek pri pranju vozila.\n\nNavodila za uporabo:\nEn zamašek sredstva zredčite z 8 L vode. Vozilo perite v senci in ko je površina ohlajena. Vozilo sperite z vodo, da odstranite trde delce. Začnite z nanosom detergenta od zgoraj navzdol. Če vozilo perete na sončen dan, ga je priporočljivo večkrat sprati. Ne pustite, da se detergent zasuši na površini. Po pranju vozilo sperite s curkom vode, da voda lepše odteče s površine. Za uporabo v penomatih sredstvo redčite po želji. Po predpranju s Honeydew Snow Foam priporočamo še pranje vozila s šamponom Chemical Guys Mr. Pink oz. Citrus Wash & Gloss.\n\nVarnostni napotki:\nVsebuje: Dodecilbenzensulfonska kislina. Nevarno: H314 Povzroča hude opekline kože in poškodbe oči. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. EUH208 Vsebuje dišavo. Lahko povzroči alergijski odziv. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči. P301 + P310 + P330 PRI ZAUŽITJU: takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. Izprati usta. P302 + P352 PRI STIKU S KOŽO: umiti z veliko vode. P305 + P351 + P310 PRI STIKU Z OČMI: previdno izpirati z vodo nekaj minut. Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "18,97 €",
      "badge": "Šampon",
      "sku": "DZ-CP033",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Chemical Guys",
      "compatibility": "ročno pranje, penilniki in penomati; lak, voski in zaščitni premazi",
      "orderNote": "473 ml; pH-nevtralni peneči šampon z vonjem po meloni.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1897,
      "featured": false,
      "searchTerms": "chemical guys honeydew snow foam 473ml snežna pena šampon penilnik penomat ph nevtralno melona predpranje",
      "image": "images/products/chemical-guys-honeydew-snow-foam.avif",
      "requestedImage": "images/products/chemical-guys-honeydew-snow-foam.avif",
      "imageAlt": "Chemical Guys Honeydew Snow Foam 473ml",
      "theme": "linear-gradient(135deg, #84cc16, #0f172a)"
    },
    {
      "name": "K2 Felix 750ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Pripravljeno čistilo za platišča in trdovratno umazanijo pri zunanjem čiščenju.",
      "price": "4,59 €",
      "regularPrice": "4,97 €",
      "supplierPrice": "3,23 €",
      "badge": "Platišča",
      "sku": "DZ-CP05",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "purchaseUrl": "https://www.operi-avto.si/pripravljeno-za-uporabo/50-k2-felix-5906534000781.html",
      "brand": "K2",
      "compatibility": "univerzalno za nego vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "checkoutAmount": 459,
      "featured": false,
      "searchTerms": "k2 felix platišča pripravljeno čistilo zunanjost",
      "image": "images/products/k2-felix.avif",
      "imageAlt": "K2 Felix 750ml",
      "theme": "linear-gradient(135deg, #15803d, #0f172a)",
      "cartEnabled": true
    },
    {
      "name": "Renovo Soft Top Canvas Cleaner 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Sredstvo za redno čiščenje in osveževanje kabrio streh in ponjav na plovilih. Odstranjuje površinsko in globoko vžrto umazanijo. Ne povzroča razbarvanja oz. spremembe barve na strehi. Soft Top Canvas Cleaner je primeren za čiščenje streh pred nanosom Renovo Soft Top Reviever-ja.\n\nNavodila za uporabo:\nSredstvo vedno najprej preizkusite na skritem mestu. Z ščetko odstranite površinsko umazanijo. Rahlo napršite površino z čisto vodo (strehe ne zmočite preveč). Pred nanosom dobro pretresite. Vsebino čistila prelijte v posodo. Sredstvo enakomerno nanesite na površino s čistim čopičem. Nanašajte s sredine proti robu. Pustite delovati od 20 do 40 minut, da sredstvo prodre v madež in ga zmehča. V čisto vedro nalijte vročo vodo (toliko vročo, kolikor jo lahko prenesete) in s krtačo dobro zdrgnite površino. Krtačo redno splahujte v vedru z vročo vodo. Na koncu površino dobro sperite s tekočo vodo.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila za uporabo.",
      "price": "31,97 €",
      "badge": "Kabrio strehe",
      "sku": "DZ-CP039",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Renovo",
      "compatibility": "platnene kabrio strehe in ponjave na plovilih",
      "orderNote": "500 ml; čistilo za redno čiščenje in osveževanje platnenih streh in ponjav.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 3197,
      "featured": false,
      "searchTerms": "renovo soft top canvas cleaner 500ml kabrio streha platno ponjava plovilo čistilo osveževanje",
      "image": "images/products/renovo-soft-top-canvas-cleaner-500ml.avif",
      "imageAlt": "Renovo Soft Top Canvas Cleaner 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)"
    },
    {
      "name": "K2 Spid Wax 770ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Tekoči vosek K2 Spid Wax je unikaten sintetični vosek, ki ga odlikuje ga enostaven nanos in dolgotrajna zaščita pred atmosferskimi vplivi. Zagotavlja UV zaščito površinam, ščiti in varuje pred sončno svetlobo – poškodbe površine. Poleg zaščite zagotavlja tudi maksemialen lesk na površinah. Primeren za vse, ki bi želeli na hitro povoskati vozilo, saj Spid wax enostavno napršimo še na mokro vozilo in speremo z vodo.\n\nNavodila za uporabo:\nVozilo najprej dobro očistimo z curkom vode in tako odstranimo vse nečistoče. Vozilo umijemo z kvalitetnim avto šamponom in speremo z vodo. Ko je vozilo še mokro po celotni površini napršimo zaščitni vosek. Zbrišemo z krpo za brisanje karoserije. Lahko ka nanašamo tudi na suho vozilo z aplikatorjem ali mikro krpo.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. P102 hraniti izven dosega otrok.",
      "price": "6,97 €",
      "badge": "Tekoči vosek",
      "sku": "DZ-CP040",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "K2",
      "compatibility": "mokre in suhe zunanje površine vozila",
      "orderNote": "770 ml; sintetični tekoči vosek z UV-zaščito in visokim sijajem.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 697,
      "featured": false,
      "searchTerms": "k2 spid wax 770ml tekoči sintetični vosek uv zaščita lesk mokro vozilo karoserija",
      "image": "images/products/k2-spid-wax-770ml.avif",
      "imageAlt": "K2 Spid Wax 770ml",
      "theme": "linear-gradient(135deg, #0284c7, #111827)"
    },
    {
      "name": "K2 Express Plus 1L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Visoko koncentriran šampon za ročno pranje vozil z dodatkom voska za visoki sijaj in zaščito površin. Povsem varno ga uporabljamo na vseh površinah. Ustvarja stabilno penjenje, kar zagotavlja odličen čistilni učinek. Šampon je izredno koncentriran, zato je izredno ekonomičen. Dodatki voska poskrbijo za maksimalen lesk in zaščito vašega jeklenega konjička. Zagotavlja odbijanje vodnih kapljic in deluje antistatično.\n\nNavodila za uporabo: \nVozilo speremo z vodnim curkom. V vedro nalijemo vodo in van zlijemo šampon in dobro premešamo ( 3 pokrovčke - vedro). Šampon nanašamo na površino ročno z gobami za pranje vozil. Dobro speremo z vodo in vodo odstranimo z odstranjevalci vode in prebrišemo s krpo za sušenje karoserije.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. Pozor: H319 Povzroča hudo draženje oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine po Uredbi o detergentih EC 648/2004 < 5%: anionske površinsko aktivne snovi; parfumi, konzervansi (Methylchloroisothiazolinone, Methylisothiazolinone)",
      "price": "4,97 €",
      "badge": "Šampon z voskom",
      "sku": "DZ-CP041",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "K2",
      "compatibility": "ročno pranje vseh zunanjih površin vozila",
      "orderNote": "1 L; koncentriran avtošampon z voskom za sijaj in zaščito.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 497,
      "featured": false,
      "searchTerms": "k2 express plus 1l šampon vosek ročno pranje koncentrat sijaj zaščita antistatično",
      "image": "images/products/k2-express-plus.avif",
      "imageAlt": "K2 Express Plus 1L",
      "theme": "linear-gradient(135deg, #2563eb, #111827)"
    },
    {
      "name": "Komplet finih nano gobic za težje dostopna mesta, SGCB Nano Polishing Pad Soft Kit 5/1",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Nano fina polirna gobica za poliranje težje dostopnih mest. Premer gobice je 40 mm. V kompletu je 5 gobic.",
      "price": "9,97 €",
      "badge": "Komplet 5/1",
      "sku": "DZ-PL01",
      "brand": "SGCB",
      "compatibility": "za poliranje težje dostopnih mest",
      "orderNote": "Premer gobice: 40 mm; komplet vsebuje 5 mehkih nano polirnih gobic.",
      "checkoutAmount": 997,
      "searchTerms": "SGCB nano polishing pad soft kit 5/1 fine fina polirna gobica 40 mm težje dostopna mesta komplet 5 gobic",
      "image": "images/products/sgcb-nano-polishing-pad-soft-kit-51.avif",
      "requestedImage": "images/products/sgcb-nano-polishing-pad-soft-kit-51.avif",
      "imageAlt": "Komplet petih finih SGCB nano polirnih gobic premera 40 mm",
      "theme": "linear-gradient(135deg, #e50914, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Komplet štirih polirnih gobic s patentiranim vzorcem, ShineMate Diamond Pad Kit",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Komplet penastih polirnih gobic Shine Mate Black Diamnod. V kompletu so štiri polirne gobice premera 130mm.\n\nUnikatna polirna gobica z patentiranim vzorcem je zasnovana za najzahtevnejše uporabnike. Poseben  Diamond vzorec na površini gobe omogočajo enakomerno porazdelitev paste po celi gobici ter preprečujejo preveliko segrevanje laka med poliranjem. Sredinska luknja omogoča boljše odvajanje toplote in lažje centriranje na podložno ploščo polirnega stroja. Poseben dvojni konus gobice omogoča, da je poliranje neravnin bistveno enostavnejše.  Gobica je izdelana iz najkvalitetnejših materialov, kar ji zagotavlja dolgo življenjsko dobo in visoko efektivnost.\n\nShine Mate Diamond polirni sistem:\n- Shine Mate Diamond pad Green     (Ultra groba)\n- Shina Mate Diamond Pad Yellow    (Groba)\n- Shina Mate Diamond Pad Orange   (Srednja)\n- Shina Mate Diamond Pad Red        (Fina)",
      "price": "42,97 €",
      "badge": "Komplet 4/1",
      "sku": "DZ-PL02",
      "brand": "ShineMate",
      "compatibility": "za poliranje laka s polirnimi stroji",
      "orderNote": "V kompletu so štiri polirne gobice premera 130 mm.",
      "checkoutAmount": 4297,
      "searchTerms": "ShineMate Diamond Pad Kit Shine Mate Black Diamond polirne gobice 130 mm ultra groba groba srednja fina komplet 4/1",
      "image": "images/products/shine-mate-diamond-pad-kit.avif",
      "requestedImage": "images/products/shine-mate-diamond-pad-kit.avif",
      "imageAlt": "Komplet štirih polirnih gobic ShineMate Diamond Pad Kit",
      "theme": "linear-gradient(135deg, #111827, #f59e0b)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Komplet za poliranje z rotacijskimi stroji, Amio Car polishing set 15 pcs",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Priročen komplet za poliranje v kombinaciji z rotacijskimi polirnimi stroji, saj so podložne plošče opremljene z standardnim M14 nastavkom.\n\nVsebina kompleta:\n- 1 x podložna plošča 25mm\n- 1 x podložna plošča 50mm\n- 1 x podložna plošča 75mm\n- 1 x polirni podaljšek 10cm\n- 1 x polirni podaljšek 12cm\n- 1 x adapter za vrtalni stroj\n- 3 x gobica za poliranje 25mm\n- 3 x gobica za poliranje 50mm\n- 3 x gobica za poliranje 75mm",
      "price": "44,97 €",
      "badge": "Komplet 15/1",
      "sku": "DZ-PL03",
      "brand": "Amio",
      "compatibility": "za rotacijske polirne stroje z M14 nastavkom",
      "orderNote": "Komplet vsebuje podložne plošče 25, 50 in 75 mm, podaljške, adapter in polirne gobice.",
      "checkoutAmount": 4497,
      "searchTerms": "Amio Car polishing set 15 pcs poliranje rotacijski polirni stroj M14 podložna plošča adapter vrtalni stroj gobice 25mm 50mm 75mm",
      "image": "images/products/amio-car-polishing-set-15-pcs.avif",
      "requestedImage": "images/products/amio-car-polishing-set-15-pcs.avif",
      "images": [
        "images/products/amio-car-polishing-set-15-pcs.avif",
        "images/products/amio-car-polishing-set-15-pcs (1).avif",
        "images/products/amio-car-polishing-set-15-pcs (2).avif"
      ],
      "imageAlt": "Amio komplet za poliranje z rotacijskimi stroji 15 kosov",
      "theme": "linear-gradient(135deg, #1f2937, #dc2626)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Abrazivno čistilo za pripravo pred zaščito, ValetPRO Purple Passion 500ml",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Purple Passion je abraziven čistilec laka, ki odstranjuje lažje poškodbe, lažjo oksidacijo, stare premaze ter je popoln izdelek za pripravo površine na zaščitni premaz kot npr. ValetPRO Mad Wax ali Beading Marvelous. Površina po obdelavi postane ponovno gladka in bleščeča. Purple Passion je primernen za strojno in ročno obdelavo.\n\nNavodila za uporabo:\nNanesite par kapljic paste na penast aplikator ali srednje grobo/fino polirno gobico ter začnite s poliranjem. Ostanek paste obrišite z mikro krpo ter površino zaščitite z zaščitnim voskom ali sealantom.\n\nVarnostni napotki:\nEUH208 Vsebuje: 1,2-benzizotiazol-3(2H)-on Lahko povzroči alergijski odziv. P102 Hraniti izven dosega otrok.",
      "price": "18,97 €",
      "badge": "Abrazivno čistilo",
      "sku": "DZ-PL04",
      "brand": "ValetPRO",
      "compatibility": "za poliranje, čiščenje in zaščito vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1897,
      "searchTerms": "Abrazivno čistilo za pripravo pred zaščito, ValetPRO Purple Passion 500ml ValetPRO poliranje zaščita čiščenje",
      "image": "images/products/purple-passion.avif",
      "requestedImage": "images/products/purple-passion.avif",
      "imageAlt": "Abrazivno čistilo za pripravo pred zaščito, ValetPRO Purple Passion 500ml",
      "theme": "linear-gradient(135deg, #0f172a, #64748b)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Čistilo poliš in vosek v enem, Auto Finesse Tripple 500ml",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Auto Finesse Tripple je zaščita, čistilo in vosek v enem. Obogaten je z čistim Brazilskim carnauba voskom. Tripple je enostaven za nanos. Vozilo spolira, očisti in zaščiti v enem preprostem koraku. Odličen za hitro pripravo vozila. Po nanosu za seboj pušča sijoč in globok videz ter povsem gladko površino. Čez Tripple lahko brez težav naneseta še katerega izmed carnauba voskov in mu tako povečate obstojnost. Sredstvo je primerno tako za ročni kot tudi strojni nanos.\n\nNavodila za uporabo:\nPred nanosom dobro očistite in posušite površino. Za boljši učinek priporočamo, da s Auto Finesse Iron Out odstranite tudi vso kontaminacijo. Sredstvo nanesite na penast aplikator in z križnimi gibi dobro pokrijte celoten panel. Ko se sredstvo posuši, ga odstranite s mehko in čisto mikro krpo. Kljub temu, da Tripple nudi odlično zaščito, lahko vozilo po potrebi še dodatno zaščitite s katerim izmed carnauba voskov. Sredstvo je primerno tudi za strojni nanos s pomočjo mehke polirne gobice.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila za uporabo. EUH208  Vsebuje mergal k9n. Lahko povzroči alergijski odziv.",
      "price": "17,97 €",
      "badge": "Polish & wax",
      "sku": "DZ-PL05",
      "brand": "Auto Finesse",
      "compatibility": "za poliranje, čiščenje in zaščito vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1797,
      "searchTerms": "Čistilo poliš in vosek v enem, Auto Finesse Tripple 500ml Auto Finesse poliranje zaščita čiščenje",
      "image": "images/products/auto-finesse-tripple-500ml.avif",
      "requestedImage": "images/products/auto-finesse-tripple-500ml.avif",
      "imageAlt": "Čistilo poliš in vosek v enem, Auto Finesse Tripple 500ml",
      "theme": "linear-gradient(135deg, #0f172a, #64748b)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Komplet treh bombažnih polirnih krp, Autosol Polishing Coth Set 3/1",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Komplet treh mehkih polirnih krp iz bombaža. Odlične za nanos voskov in premazov, kakor tudi za tudi za poliranje in čiščenje. V kompletu so 3 polirne krpice.\n\nVzdrževanje:\nKrpo po uporabi operite v pralnem stroju brez uporabe mehčalca. Za pranje priporočamo uporabo detergenta za mikro krpe.",
      "price": "10,97 €",
      "badge": "Komplet 3/1",
      "sku": "DZ-PL06",
      "brand": "Autosol",
      "compatibility": "za poliranje, čiščenje in zaščito vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1097,
      "searchTerms": "Komplet treh bombažnih polirnih krp, Autosol Polishing Coth Set 3/1 Autosol poliranje zaščita čiščenje",
      "image": "images/products/polirne-krpe-autosol-3-1.avif",
      "requestedImage": "images/products/polirne-krpe-autosol-3-1.avif",
      "imageAlt": "Komplet treh bombažnih polirnih krp, Autosol Polishing Coth Set 3/1",
      "theme": "linear-gradient(135deg, #0f172a, #64748b)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "GRIZZ MatteScreen za Volkswagen Caddy 5 Discover Media (2023–2025)",
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "description": "Mat zaščitna folija GRIZZ MatteScreen za zaslon Discover Media v vozilih Volkswagen Caddy 5, letnik 2023–2025.\n\nKomplet za namestitev vključuje:\n- 1x strgalo\n- 2x suha krpica\n- 4x DustStix\n- 1x originalna embalaža",
      "price": "25,97 €",
      "badge": "Zaščita zaslona",
      "sku": "DZ-PL09",
      "brand": "GRIZZ",
      "compatibility": "Volkswagen Caddy 5 z zaslonom Discover Media, letnik 2023–2025",
      "orderNote": "Komplet za namestitev vsebuje strgalo, dve suhi krpici in štiri pripomočke DustStix.",
      "checkoutAmount": 2597,
      "searchTerms": "GRIZZ MatteScreen Volkswagen VW Caddy 5 Discover Media 2023 2024 2025 mat zaščitna folija zaslon DustStix",
      "image": "images/products/grizz-mattescreen-za-volkswagen-caddy-5-discover-media-2023-2025.avif",
      "requestedImage": "images/products/grizz-mattescreen-za-volkswagen-caddy-5-discover-media-2023-2025.avif",
      "imageAlt": "GRIZZ MatteScreen za zaslon Volkswagen Caddy 5 Discover Media",
      "theme": "linear-gradient(135deg, #111827, #64748b)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Flex VC 21 L MC 1250W",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Flex VC 21 L MC je priročen in kompakten sesalec, ki je enostaven za uporabo in prenašanje. Visoko zmogljiva turbina zagotavlja visoko sesalno moč in vakum. Mehak zagon preprečuje prenapetost (5 sekund) in v tem času odstrani vso umazanijo iz sesalne cevi. Sesalec je opremljen tudi z 220V vtičnico za ostale stroje. Na zgornjem delu se nahaja gumb, ki ustavi sesanje. Sesalec omogoča tudi izpihovanje zraka, in je tako odličen pripomoček za odstranjevanje vode z vozil, odstranjevanje listja,... Prostornina posode sesalca je 20L, posesate pa lahko 11L tekočine. Flex VC 21 L MC je odličen pripomoček za čiščenje vozil, delavnic, poslovnih prostorov in še in še.\n\nSpecifikacije:\n- Vhodna moč: 1250W\n- Max. volumen pretoka: 3600L /min\n- Max. vakum: 21000 Pa\n- Površina filtra: 3000 qcm\n- Volumen posode: 20L\n- Kapaciteta za tekočine: 11L\n- Dimenzije (ŠxDxV): 387 x 377 x 506mm\n- Teža: 6,7kg\n\nVsebina kompleta:\n- 1x Sesalec Flex VC 21 L MC\n- 1x Sesalna cev 3,5m\n- 2x Aluminijast podaljšek\n- 1x Ozek nastavek\n- 1x Krtača za tla\n- 1x Širok nastavek\n- 1x Okrogel krtačni nastavek\n- 1x Držalo za električni kabel\n- 1x Vrečka\n\nGarancijski rok: 2 leti od datuma nakupa",
      "price": "249,99 €",
      "badge": "Sesalec",
      "sku": "DZ-T01",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Flex",
      "compatibility": "čiščenje vozil, delavnic in poslovnih prostorov",
      "orderNote": "Garancijski rok: 2 leti od datuma nakupa.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 24999,
      "featured": false,
      "searchTerms": "flex vc 21 l mc 1250w sesalec mokro suho izpihovanje delavnica vozila 20l 11l",
      "image": "images/products/sesalnik-flex-vc-21-m-c.avif",
      "imageAlt": "Flex VC 21 L MC 1250W sesalec",
      "theme": "linear-gradient(135deg, #dc2626, #111827)"
    },
    {
      "name": "MaxShine Detailing Stool",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Delovni stol na kolesih je nepogrešljiv pripomoček in je primeren za vsako delavnico, saj znatno olajša delo. Odličen je za poliranje vozil. Ima nastavljivo višino in odlagalni prostor za pripomočke. Kolesa ne puščajo sledi, se enostavno vrtijo okoli svoje osi in so dovolj velika za različne površine.\n\nTehnični podatki:\n- Višina: 41–55 cm\n- Premer kolesa: 75 mm\n- Teža: 6,5 kg\n- Maks. obremenitev: 150 kg",
      "price": "75,99 €",
      "badge": "Delovni stol",
      "sku": "DZ-T02",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "MaxShine",
      "compatibility": "delavnice, garaže in poliranje vozil",
      "orderNote": "Nastavljiva višina 41–55 cm; največja obremenitev 150 kg.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 7599,
      "featured": false,
      "searchTerms": "maxshine detailing stool delovni stol na kolesih poliranje nastavljiva višina delavnica",
      "images": [
        "images/products/maxshine-detailing-stool.avif",
        "images/products/maxshine-detailing-stool (1).avif"
      ],
      "image": "images/products/maxshine-detailing-stool.avif",
      "imageAlt": "MaxShine Detailing Stool delovni stol na kolesih",
      "theme": "linear-gradient(135deg, #f59e0b, #111827)"
    },
    {
      "name": "SGCB Electric Hose Reel 10m",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "V kolikor ste naveličani pospravljanja nadležnih podaljškov in zapletanja žic, je SGCB Electric Reel idealna rešitev. Profesionalni avtomatski navijalec za elektriko je fleksibilni podaljšek, ki zagotavlja, da je vaš 220 V vtikač vedno tam, kjer ga potrebujete. Dolžina žice 10 m zagotavlja maksimalno fleksibilnost v delavnici.\n\nTehnične karakteristike:\n- Ohišje: odporna plastika\n- Premer žice: 1,5 mm\n- Dolžina cevi: 10 m\n- Dolžina priključne cevi: 1 m\n- Maksimalna moč: 230 V",
      "price": "99,97 €",
      "badge": "Kabelski navijalec",
      "sku": "DZ-T03",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "SGCB",
      "compatibility": "električni priklop in organizacija delavnice",
      "orderNote": "10-metrski avtomatski električni navijalec z 1 m priključnega kabla.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 9997,
      "featured": false,
      "searchTerms": "sgcb electric hose reel 10m električni avtomatski navijalec kabel podaljšek 220v 230v delavnica",
      "image": "images/products/sgcb-electric-hose-reel-10m.avif",
      "imageAlt": "SGCB Electric Hose Reel 10m električni navijalec",
      "theme": "linear-gradient(135deg, #eab308, #111827)"
    },
    {
      "name": "Poka Premium Detailing Trolley Pro",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Voziček je zasnovan posebej za detailerje in entuziaste. Glavni prednosti vozička sta priročnost in funkcionalnost. Voziček je izjemno praktičen in narejen iz najkvalitetnejših materialov, kar poveča njegovo uporabnost. Njegova ravno pravšnja višina in stabilnost sta le dve izmed njegovih prednosti. Narejen je iz visokokakovostnega prašno barvanega jekla z zunanje in notranje strani. To zagotavlja leta brezskrbne uporabe ter zaščito pred poškodbami in oksidacijo.\n\nPrednosti vozička:\n- višina vozička je 80 cm\n- 3 police velikosti 40 × 50 cm in višino roba 10,5 cm\n- 4 držala za polirne stroje (dva za večje in dva za manjše polirne stroje)\n- 5 lukenj za odlaganje čopičev\n- 2 odlagalni mesti za stekleničke keramičnih premazov (premer luknje je 43 mm, primerno za stekleničke do 100 ml)\n- 2 mesti za odlaganje razpršilk\n- 4 kolesa premera 50 mm iz kakovostne gume zagotavljajo stabilnost tudi na neravnih površinah\n- trije horizontalni paneli za odlaganje polirnih strojev, mikro krp in plastenk\n- vrezani številki »1« in »2« za lažje ločevanje mikro krp pri nanašanju različnih premazov\n- gumijaste zaščite robov preprečujejo poškodbe polirnega stroja pri obešanju\n\nPOZOR: Material in pripomočki, ki so na sliki na vozičku, niso predmet dobave!",
      "price": "259,97 €",
      "badge": "Detailing voziček",
      "sku": "DZ-T04",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Poka Premium",
      "compatibility": "detailing studii, delavnice in polirni stroji",
      "orderNote": "Material in pripomočki, prikazani na vozičku, niso predmet dobave.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 25997,
      "featured": false,
      "searchTerms": "poka premium detailing trolley pro voziček detailer polirni stroji police čopiči mikro krpe",
      "image": "images/products/poka-premium-detailing-trolley-pro.avif",
      "imageAlt": "Poka Premium Detailing Trolley Pro voziček",
      "theme": "linear-gradient(135deg, #dc2626, #111827)"
    },
    {
      "name": "Carmotion Mobile Tool Trolley",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Mobilni voziček za orodje s 3 policami. Dodatno ima voziček držalo za različne vrste drobnega orodja, kot so izvijači. Voziček ima 2 vrtljivi kolesi in 2 fiksni kolesi.\n\nMaterial: jeklo.\nDimenzije vozička: 790 × 360 mm.\nDimenzije police: 660 × 360 mm.\nMaks. obremenitev: 100 kg.",
      "price": "59,97 €",
      "badge": "Voziček za orodje",
      "sku": "DZ-T05",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Carmotion",
      "compatibility": "delavnice, garaže in organizacija orodja",
      "orderNote": "Tri police; največja skupna obremenitev 100 kg.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 5997,
      "featured": false,
      "searchTerms": "carmotion mobile tool trolley troley mobilni voziček orodje 3 police jeklo delavnica",
      "image": "images/products/carmotion-mobile-tool-troley.avif",
      "requestedImage": "images/products/carmotion-mobile-tool-troley.avif",
      "images": [
        "images/products/carmotion-mobile-tool-troley.avif",
        "images/products/carmotion-mobile-tool-troley (1).avif",
        "images/products/carmotion-mobile-tool-troley (2).avif"
      ],
      "imageAlt": "Carmotion Mobile Tool Trolley voziček za orodje",
      "theme": "linear-gradient(135deg, #2563eb, #111827)"
    },
    {
      "name": "Good Stuff Microfiber Wash 1000ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Mikro krpe so ene izmed pomembnejših detailing pripomočkov. Zato je precej pomembna tudi njihova nega saj lahko v nasprotnem primeru postanejo precejšnji strošek. Good Stuff Microfiber Wash je namensko čistilo za pranje mikro krp. Njegova glavna lastnost je, da povrne vpojnost in učinkovitost ter poskrbi, da mikro krpe ostanejo mehke, prijetne na otip in varne za uporabo na občutljivih površinah. Je prijetnega vonja in dermatološko testiran.\n\nNavodila za uporabo:\nZa eno pranje (5 kg) uporabite 50 ml izdelka. V primeru trdovratnejše umazanije krpe namočite v 1 L vode in 50 ml čistila ter pustite delovati 30–40 minut. Krpe nato strojno operite pri 40 °C do 60 °C.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo. Sestavine po Uredbi o detergentih EC 648/2004: Lanolin; anionske in neionske površinsko aktivne snovi; 5–20 % amfoterne površinsko aktivne snovi, parfumi.",
      "price": "14,97 €",
      "badge": "Nega mikro krp",
      "sku": "DZ-CP034",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Good Stuff",
      "compatibility": "mikro krpe in drugi tekstilni detailing pripomočki",
      "orderNote": "1000 ml; namensko čistilo za pranje in nego mikro krp.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1497,
      "featured": false,
      "searchTerms": "good stuff microfiber wash 1000ml čistilo pranje nega mikro krpe vpojnost mehkoba",
      "image": "images/products/good-stuff-microfiber-wash-500ml.avif",
      "imageAlt": "Good Stuff Microfiber Wash 1000ml",
      "theme": "linear-gradient(135deg, #2563eb, #0f172a)"
    },
    {
      "name": "CarPro Spotless 2.0 Cleaner 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "CarPro Spotless 2.0 kemično odstrani mineralne depozite, ki ostanejo na površini zaradi vodnih kapljic, preden se popolnoma zasušijo na laku. Če sledi mineralnih depozitov ne odstranite pravočasno, lahko poškodujejo lak do te mere, da ga je potrebno spolirati. Vodne kapljice povzročajo permanentne poškodbe na laku, plastiki in celo steklu. Z uporabo Spotless Cleaner-ja podaljšate življenjsko dobo laka in barve. Spotless je mešanica previdno in uravnoteženo zmešanih kislin, ki nežno odstranjujejo depozite in vozilo ohranjajo lepo in sijoče. Sredstvo lahko uporabljate tudi za vzdrževanje C.Quartz zaščitnih premazov.\n\nNavodila za uporabo:\nDobro pretresite plastenko, da aktivirate sestavine. Sredstvo najprej preizkusite na skritem mestu. Sredstvo vedno nanašajte na ohlajeno vozilo in v senci. Napršite na površino in podrgnite madež z gobo. Ostanek sredstva obrišite s čisto mikro krpo in dobro sperite z vodo, da nevtralizirate čistilo. Mesto čiščenja do suhega obrišite s krpo za sušenje vozil. V kolikor madeža niste popolnoma odstranili, ponovite postopek. Lahko vpliva na obstojnost zaščitnega premaza za steklo.\n\nVarnostni napotki:\nVsebuje: Natrijev lauril etoksi sulfat, tetranatrijev etilendiamintetraacetat, fosforjeva kislina; ortofosforjeva kislina; amonijev bifluorid; amonijev hidrogendifluorid. Nevarno: P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine/isker/odprtega ognja/vročih površin – kajenje prepovedano. P260 Ne vdihavati prahu/dima/plina/meglice/hlapov/razpršila. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P301 + P330 + P331 PRI ZAUŽITJU: izprati usta. NE izzvati bruhanja. P303 + P361 + P353 PRI STIKU S KOŽO (ali lasmi): takoj odstraniti/sleči vsa kontaminirana oblačila. Izprati kožo z vodo/prho. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P405 Hraniti zaklenjeno. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. EUH208 Vsebuje citral. Lahko povzroči alergijski odziv.",
      "price": "11,97 €",
      "badge": "Vodni madeži",
      "sku": "DZ-CP035",
      "availability": "Ni na zalogi",
      "delivery": "Dobavni rok trenutno ni znan",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "CarPro",
      "compatibility": "lak, plastika, steklo in C.Quartz zaščitni premazi",
      "orderNote": "500 ml; odstranjevalec mineralnih depozitov in vodnih madežev.",
      "checkoutEnabled": false,
      "cartEnabled": false,
      "checkoutAmount": 1197,
      "featured": false,
      "searchTerms": "carpro spotless 2.0 cleaner 500ml vodni madeži mineralni depoziti vodni kamen lak steklo cquartz",
      "image": "images/products/carpro-spotless-cleaner-500ml.avif",
      "imageAlt": "CarPro Spotless 2.0 Cleaner 500ml",
      "theme": "linear-gradient(135deg, #0ea5e9, #111827)",
      "stockStatus": "out_of_stock",
      "catalogSuspended": true
    },
    {
      "name": "Kwazar Mercury Super Pro+ 1L 360 Modra",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Kwazar predstavlja unikatno razpršilko, ki vam skrajša delovni čas za 50 %. Zaradi posebne pršilne glave z enim pritiskom na sprožilec tekočino razprši kar dvakrat. Ta razpršilka je eden izmed najbolj uporabljenih pripomočkov po detailing delavnicah po vsem svetu. Kvalitetna izdelava tako razpršilke kot tudi pršilne glave. Volumen razpršilke je 1 L. Opremljena je s kvalitetnimi viton tesnili. Sistem omogoča vrtenje pršilke za 360 stopinj.\n\nNa voljo v modri, zeleni, rdeči ali rumeni barvi za lažje ločevanje.\n\nPršilka ni primerna za uporabo agresivnih kemikalij ali kislin!",
      "price": "11,97 €",
      "badge": "Razpršilka",
      "sku": "DZ-CP036",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Kwazar",
      "compatibility": "detailing čistila brez agresivnih kemikalij ali kislin",
      "orderNote": "1 L; dvojni razpršilec s 360-stopinjskim delovanjem in viton tesnili.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1197,
      "featured": false,
      "searchTerms": "kwazar mercury super pro plus 1l 360 modra razpršilka dvojni razpršilec viton detailing",
      "image": "images/products/kwazar-mercury-super-pro-1l-360-moder.avif",
      "imageAlt": "Kwazar Mercury Super Pro+ 1L 360 Modra razpršilka",
      "theme": "linear-gradient(135deg, #2563eb, #111827)"
    },
    {
      "name": "Meguiar's Gold Class Trim Detailer 298ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Z edinstvenim Meguiar's Gold Class Trim Detailer-jem pridobijo gumijasti in vinilni deli negovan prvotni videz, ki ostane več tednov, celo mesecev, hkrati pa umetno maso globinsko očisti! Odstrani tudi bele ostanke od poliranja na umetnih masah. Idealen je za nelakirane odbijače iz umetne mase ter okrasne letve iz gume. Stopnjo sijaja lahko regulirate s številom nanosov sredstva na površino.\n\nNavodila za uporabo:\nVozilo najprej dobro operemo z avto šamponom. Pred uporabo plastenko dobro pretresemo. Za najboljše rezultate delamo v senci. Priporočamo nanos na hladno površino. S čisto bombažno krpo ali aplikatorjem za nanos enakomerno nanesemo na površino. Po potrebi višek proizvoda obrišite s čisto krpo. Če je površina močno zbledela, sta potrebna dva nanosa.\n\nVarnostni napotki:\nPred uporabo natančno preberite etiketo in upoštevajte navodila za uporabo! EUH208 Vsebuje: 3 (2H)-izotiazolon, 5-kloro-2-metil-, mešanica z 2-metil-3 (2H)-izotiazolon. Lahko povzroči alergijski odziv. Sestavine glede na uredbo 648/2004: 15–30 %: alifatski ogljikovodiki. Vsebuje: parfumi, zmes metil kloro izotiazolinon in metil izotiazolinon (3 : 1).",
      "price": "15,97 €",
      "badge": "Nega plastike",
      "sku": "DZ-CP037",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Meguiar's",
      "compatibility": "nelakirana zunanja plastika, vinil, gumijaste letve in odbijači",
      "orderNote": "298 ml; globinsko čisti ter obnovi videz plastike, vinila in gume.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1597,
      "featured": false,
      "searchTerms": "meguiars gold class trim detailer 298ml nega plastike vinil guma odbijači okrasne letve sijaj",
      "image": "images/products/meguiar-s-gold-class-trim-detailer.avif",
      "imageAlt": "Meguiar's Gold Class Trim Detailer 298ml",
      "theme": "linear-gradient(135deg, #f59e0b, #111827)"
    },
    {
      "name": "Meguiar's Gold Class Endurance Tire Gel 473ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Meguiar's Tire Endurance gel je vodilno sredstvo za nego in ohranjanje pnevmatik. Drži tudi po več tednov. Pnevmatike ne porjavijo niti ob dežju, snegu in ostalih težjih vremenskih neprilikah. Zaradi svoje inovativne sestave v obliki gela je izredno izdaten in zato tudi izredno ekonomičen, saj je poraba zelo majhna. Ko se sredstvo na pnevmatikah posuši, postane vodoodporno. Endurance Tyre Gel je bil izbran za najboljši produkt za nego gum v letu 2014!\n\nNavodila za uporabo:\nPnevmatike najprej dobro operemo s šamponom in posušimo. Gel v manjši količini nanesemo na aplikator ali suho čisto krpo in ga nanesemo na stransko površino pnevmatike. V kolikor želimo še boljši učinek, postopek ponovimo še enkrat, ko se pnevmatika posuši. Priporočilo: aplikator ali krpo, ki smo jo uporabili za nanos gela, uporabljamo izključno za ta namen. Opozorilo: gela ne nanašamo na tekalno površino pnevmatike. Posebno pazljivi moramo biti pri pnevmatikah za motorna kolesa.\n\nVarnostni napotki:\nPred uporabo natančno preberite etiketo in upoštevajte navodila za uporabo! Vsebuje: destilati (zemeljsko olje), lahki, obdelani z vodikom, destilati (zemeljsko olje), hidrotretirani srednji del. Pozor: H336 Lahko povzroči zaspanost ali omotico. EUH066 Ponavljajoča izpostavljenost lahko povzroči nastanek suhe ali razpokane kože. P101 Če potrebujete zdravniško pomoč, pokažite embalažo ali etiketo. P102 Hraniti zunaj dosega otrok. P261 Ne vdihavati hlapov. P271 Uporabljati le v dobro prezračevanih prostorih ali na prostem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "18,97 €",
      "badge": "Nega pnevmatik",
      "sku": "DZ-CP038",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "brand": "Meguiar's",
      "compatibility": "stranske površine avtomobilskih pnevmatik",
      "orderNote": "473 ml; dolgotrajni vodoodporni gel za nego pnevmatik.",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "checkoutAmount": 1897,
      "featured": false,
      "searchTerms": "meguiars gold class endurance tire tyre gel 473ml nega pnevmatik gume sijaj vodoodporen",
      "image": "images/products/meguiar-s-gold-class-endurance-tire-gel.avif",
      "requestedImage": "images/products/meguiar-s-gold-class-endurance-tire-gel.avif",
      "imageAlt": "Meguiar's Gold Class Endurance Tire Gel 473ml",
      "theme": "linear-gradient(135deg, #7c3aed, #111827)"
    },
    {
      "name": "Americol Car & Truckwash 20L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Koncentrirano biološko razgradljivo čistilno sredstvo. Unikatna formulacija zagotavlja stabilno penjenje in učinkovitost na vseh površinah. Zagotavlja visok sijaj. Varno ga uporabljamo na aluminijastih površinah, sintetičnih materialih, barvanih površinah in gumi. Posebno je razvito za odstranjevanje umazanije s pomočjo visokotlačnih čistilcev. Poleg čiščenja osebnih vozil je primerno za čiščenje avtobusov, kamionov in delovnih strojev.\n\nCena je izražena na 1 L.\n\nNavodila za uporabo:\nSredstvo je močno koncentrirano, zato ga redčimo z vodo. Priporočeno razmerje mešanja z vodo je 2–3 % (1:50–1:33) za avtomatske pralnice, 3–5 % (1:33–1:20) za čiščenje z visokotlačnimi čistilci in 1–2 % (1:100–1:50) za ročno nanašanje. Nanesemo ga na površino z razpršilci, krtačami ali gobami. Pustimo nekaj minut in speremo z vodo. Postopek čiščenja izboljšamo z uporabo vroče vode.\n\nVarnostni napotki:\nVsebuje: Amini, kokosov alkildimetil, N-oksidi; Alkil glukozid, C8-16; Natrijev hidroksid. Nevarno: H314 Povzroča hude opekline kože in poškodbe oči. P260 Ne vdihavati prahu/dima/plina/meglice/hlapov/razpršila. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P301 + P330 + P331 PRI ZAUŽITJU: izprati usta. NE izzvati bruhanja. P303 + P361 + P353 PRI STIKU S KOŽO (ali lasmi): Takoj sleči vsa kontaminirana oblačila. Izprati kožo z vodo/prho. P304 + P340 PRI VDIHAVANJU: Prenesti osebo na svež zrak in jo pustiti v udobnem položaju, ki olajša dihanje. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P321 Posebno zdravljenje (glejte navodila na tej etiketi). P405 Hraniti zaklenjeno. Sestavine po Uredbi o detergentih EC 648/2004 < 5 %: anionske površinsko aktivne snovi, neionske površinsko aktivne snovi.",
      "price": "7,06 €",
      "badge": "Visokotlačno pranje",
      "sku": "DZ-CP042",
      "brand": "Americol",
      "compatibility": "aluminij, sintetični materiali, barvane površine in guma",
      "orderNote": "20 L; cena je izražena na 1 L.",
      "checkoutAmount": 706,
      "searchTerms": "americol car truckwash 20l šampon visokotlačno pranje avtobus kamion delovni stroj koncentrat",
      "image": "images/products/car-truckwash.avif",
      "imageAlt": "Americol Car & Truckwash 20L",
      "theme": "linear-gradient(135deg, #0ea5e9, #0f172a)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "K2 Pro Express 1L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Visoko koncentriran ekonomični šampon za ročno pranje vozil z dodatkom za korozijsko zaščito površin. Povsem varno ga uporabljamo na vseh površinah. Ustvarja stabilno penjenje, kar zagotavlja odličen čistilni učinek. Šampon je izredno koncentriran, zato je izredno ekonomičen.\n\nNavodila za uporabo:\nVozilo speremo z vodnim curkom. V vedro nalijemo vodo, vanj zlijemo šampon in dobro premešamo (3 pokrovčke na vedro). Šampon nanašamo na površino ročno z gobami za pranje vozil. Dobro speremo z vodo, vodo odstranimo z odstranjevalcem vode in karoserijo prebrišemo s krpo za sušenje.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. Vsebuje: Alkoholi, C12-15, etoksilirani, sulfati, natrijeve soli; Tetranatrijev etilendiaminotetraacetat; Sulfonske kisline, C14-16 alkan hidroksi in C14-16 alken, natrijeve soli. Nevarno: H315 Povzroča draženje kože. H318 Povzroča hude poškodbe oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščito za oči/obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "4,49 €",
      "badge": "Avtošampon",
      "sku": "DZ-CP043",
      "brand": "K2",
      "compatibility": "ročno pranje vseh zunanjih površin vozila",
      "orderNote": "1 L; koncentriran šampon z dodatkom za korozijsko zaščito.",
      "checkoutAmount": 449,
      "searchTerms": "k2 pro express 1l avto šampon ročno pranje koncentrat korozijska zaščita pena",
      "image": "images/products/k2-express.avif",
      "imageAlt": "K2 Pro Express 1L",
      "theme": "linear-gradient(135deg, #22c55e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Gyeon Q2M WaterSpot 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Gyeon Q2M WaterSpot Remover je učinkovit odstranjevalec trdovratnih sledi vodnega kamna s površine. Vodni kamen lahko nastane zaradi trde vode v okolici ter zaradi izhlapevanja padavin. Posledica tega je ostanek kalcijevih in mineralnih depozitov. Gyeon Q2M WaterSpot je blago kislinsko sredstvo, ki nežno odstrani vse omenjene depozite s površine. Q2M WaterSpot je zelo gost in oljnat, zato zelo malo izdelka pokrije veliko površino. Sredstvo ne hlapi, zato lahko površino večkrat obrišete.\n\nPrednosti:\n- Hitro odstrani sledi vodnega kamna\n- Idealen za uporabo na vozilih, zaščitenih z nano quartz premazi\n- Posebej uporaben na sveže zaščitenih vozilih\n- Spolzka formula preprečuje nastanek prask na površini\n- Sredstvo je že pripravljeno za uporabo\n\nTehnične podrobnosti:\n- Primerno za uporabo v ličarskih delavnicah\n- Varno za uporabo na quartz premazih\n- Rahlo kislinsko (pH 4–5)\n- Pokrivnost: 15 ml/panel\n\nNavodila za uporabo:\nQ2M WaterSpot je zelo enostaven za uporabo. Pred nanosom površino operite z nežnim pH-nevtralnim šamponom (npr. Gyeon Q2M Bathe) in površino obrišite. Napršite sredstvo neposredno na površino ali mikro krpo ter obrišite prizadeto mesto. Če je količina vodnega kamna večja oziroma bolj zasušena, nanesite večjo količino sredstva.\n\nVarnostni napotki:\nVsebuje: Metanol. Nevarno: H302+H312+H332 Zdravju škodljivo pri zaužitju, v stiku s kožo ali pri vdihavanju. H370 Škoduje organom. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati pare/aerosola. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P307+P311 PRI IZPOSTAVLJENOSTI: pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P405 Hraniti zaklenjeno.",
      "price": "12,97 €",
      "badge": "Vodni madeži",
      "sku": "DZ-CP044",
      "brand": "Gyeon",
      "compatibility": "lak in vozila, zaščitena s quartz premazi",
      "orderNote": "500 ml; odstranjevalec vodnega kamna, pripravljen za uporabo.",
      "checkoutAmount": 1297,
      "searchTerms": "gyeon q2m waterspot 500ml odstranjevalec vodni kamen mineralni depoziti quartz premaz",
      "image": "images/products/gyeon-q2m-waterspot-500ml.avif",
      "imageAlt": "Gyeon Q2M WaterSpot 500ml",
      "theme": "linear-gradient(135deg, #14b8a6, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Gyeon Q2M Bathe+ 1L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Gyeon Q2M Bathe+ je zasnovan na enaki spolzki, pH-nevtralni formuli kot običajni Q2M Bathe, vendar vsebuje SiO2 polimere. Rezultat tega je šampon, ki ne le očisti, temveč tudi zaščiti površino. Površina po pranju postane hidrofobna, odbija vodo in umazanijo, učinek pa je obstojen več tednov. Že eno samo hitro pranje za seboj pušča močan hidrofoben sloj, zaradi katerega je naslednje pranje vozila bistveno lažje. Le 15–20 ml šampona v 12 L vode je dovolj, da očistite in zaščitite svoje vozilo. Je odlična rešitev za zimske mesece, ko je pranje vozila nekoliko težje.\n\nPrednosti:\n- pH-nevtralen šampon, obogaten s SiO2 delci\n- Zagotavlja visok sijaj površine po pranju\n- Hidrofobne sposobnosti odbijajo vodo in umazanijo\n- Obstojnost zaščite je približno 6 tednov\n- Idealen za uporabo v zimskih mesecih\n- Visoko koncentrirana formula – redčenje do 1:500 (šampon:voda)\n\nNavodila za uporabo:\nGyeon Q2M Bathe+ lahko uporabljate na dva različna načina: kot navaden šampon ali ga nanašate neposredno z rokavico takoj po pranju in sperete z vodo. Za najboljše rezultate pri uporabi kot navaden šampon ga zredčite z vodo v razmerju 1:500. Vozilo operite od strehe navzdol in sperite z visokotlačnim čistilcem. Če želite šampon uporabljati kot zaščitni premaz, nanesite nekaj kapljic šampona na gobo ali rokavico (namočeno v toplo vodo), razmažite po vozilu in po 2–3 minutah sperite z visokotlačnim čistilcem. Vozilo nato do suhega obrišite s kakovostno mikro krpo.\n\nVarnostni napotki:\nPozor: H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P302+P352 PRI STIKU S KOŽO: umiti z veliko vode. P305+P351+P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem.",
      "price": "39,97 €",
      "badge": "SiO2 šampon",
      "sku": "DZ-CP045",
      "brand": "Gyeon",
      "compatibility": "vse zunanje površine in zaščitni premazi vozila",
      "orderNote": "1 L; pH-nevtralen SiO2 šampon z do šesttedensko zaščito.",
      "checkoutAmount": 3997,
      "searchTerms": "gyeon q2m bathe plus 1l sio2 šampon hidrofoben zaščita sijaj ph nevtralen",
      "image": "images/products/gyeon-q2m-bathe-1l.avif",
      "images": [
        "images/products/gyeon-q2m-bathe-1l.avif",
        "images/products/gyeon-q2m-bathe-1l (1).avif"
      ],
      "imageAlt": "Gyeon Q2M Bathe+ 1L",
      "theme": "linear-gradient(135deg, #06b6d4, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Chemical Guys Glossworkz Auto Bathe 473ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Premium pH-uravnotežen šampon za ročno pranje vozil z dodanim povečevalcem sijaja. Varen je za uporabo na zaščitenih površinah. Je odlična izbira za tedensko pranje, saj vozilu povrne »pravkar povoskan« sijaj. Visoko peneč, zato je primeren tudi za uporabo v penomatih. Posebni lubrikanti omogočajo gladko drsenje rokavice ali gobe in s tem preprečujejo nastanek mikroprask.\n\nNavodila za uporabo:\nPred uporabo dobro pretresite. Dodajte 30 ml šampona v 4 L vode in premešajte z visokotlačnim čistilcem, da ustvarite gosto peno. Operite vozilo od strehe navzdol. Vozilo po pranju sperite s čisto vodo in posušite z namensko mikro krpo. Šampona nikoli ne uporabljajte na vročem vozilu ali na soncu.\n\nVarnostni napotki:\nVsebuje: Dodecilbenzensulfonska kislina. Nevarno: H314 Povzroča hude opekline kože in poškodbe oči. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. EUH208 Vsebuje dišavo. Lahko povzroči alergijski odziv. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči. P301 + P310 + P330 PRI ZAUŽITJU: takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. Izprati usta. P302 + P352 PRI STIKU S KOŽO: umiti z veliko vode. P305 + P351 + P310 PRI STIKU Z OČMI: previdno izpirati z vodo nekaj minut. Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "21,97 €",
      "badge": "Šampon za sijaj",
      "sku": "DZ-CP046",
      "brand": "Chemical Guys",
      "compatibility": "ročno in penilno pranje zaščitenih zunanjih površin",
      "orderNote": "473 ml; pH-uravnotežen šampon s povečevalcem sijaja.",
      "checkoutAmount": 2197,
      "searchTerms": "chemical guys glossworkz auto bathe 473ml šampon sijaj pena penomat ročno pranje",
      "image": "images/products/chemical-guys-glossworkz-shampoo-473ml.avif",
      "imageAlt": "Chemical Guys Glossworkz Auto Bathe 473ml",
      "theme": "linear-gradient(135deg, #7c3aed, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "BigBoi D-Ionizr 1 Filtration System",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Vas moti, da je po pranju na vozilu polno zasušenih vodnih kapljic in da je brisanje vozila dolgotrajno in zamudno? Imate trdo vodo, ki pušča sledi vodnega kamna na površinah? BigBoi ima rešitev: filtrirni sistem D-Ionizr, ki bo vodo učinkovito zmehčal do te mere, da bo pranje brezskrbno in brez sledi.\n\nBigBoi D-IONIZR1 ima dvostopenjski filter. Filtra iz deionizirane smole filtrirata vodo do 0 PPM (delcev na milijon). Vgrajeni digitalni merilnik TDS odčita vhodne in izhodne vrednosti ter uporabniku zagotovi vse potrebne informacije. Na novo razviti obtočni ventil uporabniku omogoča, da preprosto izbere, ali želi filtrirni sistem uporabljati v celotnem ciklu pranja ali le med zadnjim ciklom izpiranja, kar podaljša življenjsko dobo kartuš. Prednost uporabe sistema med celotnim ciklom pranja je, da sistem znatno izboljša penjenje in učinkovitost.\n\nPrednosti:\nEn standardni vložek za deioniziranje sam filtrira približno 1200 litrov vode, odvisno od trdote vode, ki mora biti 100 TDS ali nižja. Če sistem deluje skupaj z ogljikovim filtrom, doseže 20 % (1440 litrov) večjo učinkovitost, odvisno od kakovosti vode. Če sistem uporabljate samo med ciklom izpiranja, ga boste lahko uporabljali med 160 in 192 pranji.\n\nMontaža sistema:\nSistem enostavno pritrdimo na steno ali na poseben D-Ionizr voziček, ki ni priložen v paketu. Namestitev dovoda in odvoda vode je zelo preprosta, saj je sistem že opremljen s standardnimi priključki za vodo.\n\nVsebina kompleta:\n- Ohišje rezervoarja za zgornjo namestitev\n- Vgrajen obtočni sistem\n- Vgrajen digitalni prikazovalnik TDS (odčitavanje na vhodu in izhodu)\n- 2 × 20-palčni deionizacijski filter",
      "price": "499,97 €",
      "badge": "Filtracija vode",
      "sku": "DZ-T06",
      "brand": "BigBoi",
      "compatibility": "pranje vozil z visokotlačnim ali običajnim vodnim sistemom",
      "orderNote": "Dvostopenjski filtrirni sistem z merilnikom TDS in dvema 20-palčnima filtroma.",
      "checkoutAmount": 49997,
      "searchTerms": "bigboi d ionizr 1 filtration system deionizacija filter voda tds 0 ppm vodni kamen",
      "image": "images/products/bigboi-d-ionizr-1-filtration-system.avif",
      "images": [
        "images/products/bigboi-d-ionizr-1-filtration-system.avif",
        "images/products/bigboi-d-ionizr-1-filtration-system (1).avif",
        "images/products/bigboi-d-ionizr-1-filtration-system (2).avif"
      ],
      "imageAlt": "BigBoi D-Ionizr 1 Filtration System",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Stalco Cordless Drill DS20-55BL",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Akumulatorski vrtalnik/vijačnik STALCO DS20-55BL je izjemno učinkovito orodje za montažna in gradbena dela. Ima vpenjalno glavo, ki sprejme pribor do premera 13 mm. To električno orodje se lahko uporablja za vrtanje, brušenje in vijačenje. Vrtalnik/vijačnik je idealen za gradnjo doma in manjša popravila. Opremljen z ustreznim svedrom lahko vrta luknje v les do premera 40 mm in v jeklo debeline do 13 mm.\n\nBrezkrtačni motor zagotavlja 55 Nm navora in pri najvišji nastavitvi doseže hitrosti do 1400 vrt/min. Izberete lahko eno od dveh hitrosti, prilagodite stopnjo sklopke in nastavite smer vrtenja. Poleg tega je akumulatorski vrtalnik/vijačnik STALCO zaščiten pred pregrevanjem. Enostavno zamenljiva 2 Ah baterija omogoča orodju daljše delovanje, tudi ko ni v bližini vira napajanja.\n\nVrtalnik/vijačnik je opremljen s polnilnikom in sponko za pas, shranjeno pa je v priročnem kovčku. Napravi sta priloženi dve bateriji, združljivi s standardom S-Volt, ki ju je mogoče uporabiti tudi za napajanje drugih orodij. Paket dopolnjuje funkcionalna torbica za prenašanje, v kateri je vsa dodatna oprema organizirana.\n\nZnačilnosti in prednosti:\n- Kompaktna zasnova – teža manj kot kilogram, majhne dimenzije in preprosta konstrukcija omogočajo udobno delo in enostavno shranjevanje.\n- Dodatna osvetlitev – LED-lučka pod glavo osvetli delovno območje.\n- Dobri obratovalni parametri – dve hitrosti, visok največji navor ter vrtenje v levo in desno omogočajo hitro in natančno delo.\n\nTehnični podatki:\n- Napajanje: baterijsko\n- Število baterij: 2\n- Kapaciteta baterije: 2 Ah\n- Napetost baterije: 20 V\n- Motor: brezkrtačni\n- Največji navor: 55 Nm\n- Število prestav: 2\n- Vrsta baterijske celice: Li-ion\n- Vrsta ročaja: hitroodpenjalni\n- Sklopka: da\n- Dve smeri vrtenja: da\n- Osvetlitev: da\n- Udarni način: ne\n- Teža: 0,9 kg\n- Embalaža: kovček\n- Oprema: 2 bateriji, polnilnik in sponka za pas\n- Uporaba: za domačo uporabo",
      "price": "225,26 €",
      "badge": "Akumulatorsko orodje",
      "sku": "DZ-T07",
      "brand": "Stalco",
      "compatibility": "vrtanje, brušenje in vijačenje pri montažnih, gradbenih in domačih opravilih",
      "orderNote": "Komplet vključuje vrtalnik/vijačnik, dve 2 Ah bateriji, polnilnik, sponko za pas in kovček.",
      "checkoutAmount": 22526,
      "searchTerms": "Stalco Cordless Drill DS20-55BL akumulatorski vrtalnik vijačnik 20V 55 Nm brezkrtačni 2 bateriji kovček",
      "image": "images/products/stalco-cordless-drill-ds20-55bl-2.avif",
      "requestedImage": "images/products/stalco-cordless-drill-ds20-55bl-2.avif",
      "imageAlt": "Stalco Cordless Drill DS20-55BL z baterijama in kovčkom",
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Kompakten ekscentrični polirni stroj ADBL Roller DA12075-01 + Bag",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Ergonomska zasnova stroja ADBL Roller DA12075-01 omogoča uporabniku, da doseže področja, ki so bila prej nedostopna napravam te vrste. Kratka glava in kompaktno telo omogočata delo na zahtevnih elementih, kot so odbijači ali aerodinamični paketi. Dolžina orbite 12 mm v kombinaciji z ustreznimi polirnimi materiali zagotavlja popoln zaključek polirane površine. Zmogljiv motor in stabilnost vrtenja med delovanjem in menjavo prestav omogočata hitro doseganje želene stopnje korekcije barve. Sistem Soft Start, ergonomska konstrukcija in dolg, fleksibilen napajalni kabel podpirajo uporabnika pri daljšem delu, medtem ko premišljena in preverjena zasnova zagotavlja nemoteno delovanje.\n\nPrednosti:\n- Indikator obrabe krtač signalizira potrebo po zamenjavi\n- Sistem Soft Start in hitra zaustavitev plošče po izklopu\n- Kompaktna velikost in majhna teža\n- Nedrseče telo\n- 6 prestav z gladkim prehodom med hitrostmi\n- Profilirana, kratka glava, ki se prilagaja obliki roke\n- Ergonomska oblika omogoča delo na zahtevnih elementih\n- Stabilizacija vrtenja zagotavlja enakomerno delo zaradi znatno zmanjšanih tresljajev\n- Dolg 5-metrski kabel zagotavlja svobodo med poliranjem\n\nKomplet vključuje:\n- ADBL Roller polirni stroj DA12075-01\n- Podložna plošča 75 mm – 1 kos\n- Ključ – 1 kos\n- Ogljikove ščetke – 1 komplet\n- Navodila za uporabo\n- Torba\n\nTehnični podatki:\n- Največja orbita: 12 mm\n- Premer polirne blazinice: 75 mm\n- Premer podložne plošče: 75 mm\n- Vhodna moč: 750 W\n- Obratov na minuto: 2000–5500 rpm\n- Dolžina kabla: 5 m\n- Teža: 2 kg\n- Elektronski nadzor hitrosti: da\n- Mehak zagon: da\n- Zaščitni razred: II\n- Delovna napetost: 230 V / 50 Hz",
      "price": "139,97 €",
      "badge": "Polirni stroj",
      "sku": "DZ-T08",
      "brand": "ADBL",
      "checkoutAmount": 13997,
      "searchTerms": "ADBL Roller DA12075-01 D12075-01 polirni stroj ekscentrični polirnik 75 mm 12 mm torba bag",
      "image": "images/products/adbl-roller-da12075-01-bag.avif",
      "images": [
        "images/products/adbl-roller-da12075-01-bag.avif",
        "images/products/adbl-roller-da12075-01-bag (1).avif",
        "images/products/adbl-roller-da12075-01-bag (2).avif",
        "images/products/adbl-roller-da12075-01-bag (3).avif"
      ],
      "imageAlt": "Kompakten ekscentrični polirni stroj ADBL Roller DA12075-01 s torbo",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "SGCB Tyre Sponge Aplicator 1.0",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "SGCB Tyre Sponge je specialen in unikaten aplikator na ročaju. Oblikovan je nekoliko drugače od ostalih aplikatorjev. Zaradi svoje oblike omogoča hiter in enostaven nanos gela na pnevmatike ne glede na njihovo velikost. Ergonomsko oblikovan ročaj z gumo zagotavlja dobro kontrolo nad orodjem in dober občutek. Posebna celična struktura pene omogoča, da aplikator v sebi drži velike količine gela, kar ga naredi bolj učinkovitega in efektivnega.",
      "price": "7,97 €",
      "badge": "Aplikator za pnevmatike",
      "sku": "DZ-CP047",
      "brand": "SGCB",
      "compatibility": "pnevmatike vseh velikosti in geli za nego pnevmatik",
      "orderNote": "Ergonomski aplikator na ročaju za hiter in enostaven nanos gela na pnevmatike.",
      "checkoutAmount": 797,
      "searchTerms": "SGCB Tyre Sponge Aplicator Applicator 1.0 aplikator goba pena gel pnevmatike gume ročaj",
      "image": "images/products/sgcb-tyre-sponge-aplicator-10.avif",
      "images": [
        "images/products/sgcb-tyre-sponge-aplicator-10.avif",
        "images/products/sgcb-tyre-sponge-aplicator-10 (1).avif"
      ],
      "imageAlt": "SGCB Tyre Sponge Aplicator 1.0 za nanos gela na pnevmatike",
      "theme": "linear-gradient(135deg, #ef4444, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Soft99 Detailing Bag",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Priročna Soft99 torba za shranjevanje ali transport vaših najljubših detailing pripomočkov. Dvojno šivana zadrga zagotavlja dodatno varovanje. Na dnu je opremljena z ježkom, da v prtljažnem prostoru ostane na svojem mestu. V notranjosti ima trdno predelno steno za učinkovitejše shranjevanje. Priložen je tudi jermen za nošenje preko ramen.",
      "price": "29,97 €",
      "badge": "Detailing torba",
      "sku": "DZ-CP049",
      "brand": "Soft99",
      "compatibility": "shranjevanje in transport detailing pripomočkov",
      "orderNote": "Torba s predelno steno, ježkom na dnu in ramenskim jermenom.",
      "checkoutAmount": 2997,
      "searchTerms": "Soft99 Detailing Bag Mini torba shranjevanje transport detailing pripomočki prtljažnik ramenski jermen",
      "image": "images/products/soft99-detailing-bag-mini.avif",
      "images": [
        "images/products/soft99-detailing-bag-mini.avif",
        "images/products/soft99-detailing-bag-mini (1).avif",
        "images/products/soft99-detailing-bag-mini (2).avif"
      ],
      "imageAlt": "Soft99 Detailing Bag torba za detailing pripomočke",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "CarPro CeriGlass 150ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "CarPro CeriGlass je unikatno premium sredstvo za poliranje steklenih površin, ki vsebuje cerijev oksid in je zato izredno učinkovito, saj je steklo izjemno trdna površina, ki jo z navadnimi polirnimi pastami težko obdelujemo. Stekla bodo po opravljenem delu spet popolnoma kot nova. Nanesemo ga s posebnim CeriGlass aplikatorjem ali posebnim polirnim diskom za stekla Flexipads Rayon.\n\nNavodila za uporabo:\nStekleno površino pred poliranjem dobro očistimo s kakovostnim čistilom za stekla. Plastenko dobro pretresemo, pasto nanesemo na aplikator ali polirni disk in začnemo s poliranjem. Med postopkom poliranja je treba površino večkrat napršiti z vodo. Po končanem poliranju površino očistimo s čistilom CarPro Eraser in obrišemo z mikro krpo.\n\nVarnostni napotki:\nNevarno: H304 Pri zaužitju in vstopu v dihalne poti je lahko smrtno. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P301 + P310 PRI ZAUŽITJU: takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P331 NE izzvati bruhanja. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "14,97 €",
      "badge": "Poliranje stekla",
      "sku": "DZ-CP050",
      "brand": "CarPro",
      "compatibility": "avtomobilske in druge steklene površine",
      "orderNote": "150 ml; polirno sredstvo s cerijevim oksidom za steklene površine.",
      "checkoutAmount": 1497,
      "searchTerms": "CarPro CeriGlass 150ml ceriglass cerijev oksid poliranje stekla pasta Flexipads Rayon",
      "image": "images/products/carpro-ceriglass-politura-za-stekla.avif",
      "requestedImage": "images/products/carpro-ceriglass-politura-za-stekla.avif",
      "imageAlt": "CarPro CeriGlass 150ml polirno sredstvo za stekla",
      "theme": "linear-gradient(135deg, #2563eb, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Brusna gobica za obnovo usnja",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Abrazivna gobica je nepogrešljivo orodje pri vsaki obnovi usnjenih površin pred barvanjem in obdelavo. Uporabljamo jo za glajenje grobih površin, popravilo grobih nanosov barve in odstranjevanje bolj grobih madežev. Brusni material je integriran v posebno gobico, ki omogoča boljši oprijem in vodljivost po površini. Gobica je primerna za profesionalne in domače uporabnike. Ena gobica zadošča za pripravo celotne notranjosti enega vozila.\n\nPrednosti:\n- Omogoča nežno čiščenje in matiranje usnja\n- Ergonomska oblika\n- Dimenzije: 12 cm × 10 cm\n\nNavodila za uporabo:\nPovršine obdelujemo s krožnimi gibi. Izogibamo se globokim utorom. Po potrebi postopek ponovimo, dokler ni dosežen želeni rezultat. Med delom bodite pozorni na morebitne šive v usnju. Brusni blok lahko po uporabi speremo s tekočo vodo in ga ponovno uporabimo.",
      "price": "2,97 €",
      "badge": "Obnova usnja",
      "sku": "DZ-CP051",
      "brand": "Leather Expert",
      "compatibility": "usnjene površine pred barvanjem in obnovo",
      "orderNote": "Dimenzije 12 × 10 cm; pralna in ponovno uporabna.",
      "checkoutAmount": 297,
      "searchTerms": "brusna abrazivna gobica obnova usnja matiranje glajenje Leather Expert",
      "image": "images/products/leather-expert-abrasive-pad.avif",
      "imageAlt": "Brusna gobica Leather Expert za obnovo usnja",
      "theme": "linear-gradient(135deg, #a16207, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "CarPro C.Quartz Fabric Coat 2.0 100ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "CarPro C.Quartz Fabric Coat 2.0 je izboljšana različica izjemno priljubljene starejše verzije. Je ekstremno vzdržljivo zaščitno sredstvo na osnovi nano tehnologije, ki na površini ustvarja superhidrofoben učinek. Primeren je za zaščito vseh vrst tekstilnih površin. Ščiti pred potom, soljo, vodo, tekočinami, umazanijo, bakterijami in madeži. Za razliko od podobnih izdelkov nudi prvovrstno zaščito, ne da bi vplival na zračenje in dihanje materiala. Zaradi nano tehnologije so delci sredstva tako majhni, da se oprimejo prav vsakega vlakna. Izdelek ne vpliva na videz, otip ali udobnost površine. Odporen je tudi na močnejše detergente.\n\nUporaba:\n- Kabrio strehe\n- Sedeži\n- Strop in druge obloge v vozilu\n- Preproge\n- Oblačila in obutev\n\nPrednosti:\n- Superhidrofoben učinek: tekočina takoj odteče s površine\n- Obstojnost: odporen je na mehansko obrabo in močnejša čistila, tudi z višjim pH-jem; obstojnost sredstva je eno leto\n- UV-zaščita: ščiti pred UV-žarki ter varuje površino pred bledenjem in izgubo mehkobe\n- Ohranja dihanje tkanine\n- Vsestransko varuje strope, obloge, preproge, kabrio strehe in druge površine\n- Dolgo obstojna zaščita tekstila pred vodo, umazanijo in maščobo\n- Prozoren oziroma neviden videz\n- Poživlja zbledelo notranjost in preprečuje nadaljnje bledenje\n- Preprečuje nastanek bakterij zaradi pota, umazanije, olj in tekočin\n- Ne potrebuje veliko čiščenja; običajno zadostuje vlažna mikro krpa\n- Majhna poraba: 100 ml zadostuje za približno 3 m² površin\n\nNavodila za uporabo:\nPred nanosom površino dobro očistite in popolnoma posušite. Fabric Coat dobro pretresite in enakomerno razpršite po površini. Sredstvo posušite s sušilnikom za lase ali vozilo postavite na neposredno sončno svetlobo. Opozorilo: sredstvo vedno najprej preizkusite na skritem mestu. Ni primerno za uporabo na usnju. Sredstva ne redčite z vodo.\n\nVarnostni napotki:\nVsebuje: nafta z nizkim vreliščem – neopredeljeno. Nevarno: H226 Vnetljiva tekočina in hlapi. H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. H373 Lahko škoduje organom pri dolgotrajni ali ponavljajoči se izpostavljenosti. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, isker, odprtega ognja in vročih površin. Kajenje prepovedano. P260 Ne vdihavati meglice, hlapov ali razpršila. P262 Preprečiti stik z očmi, kožo ali oblačili. P280 Nositi zaščitne rokavice, zaščitno obleko ter zaščito za oči in obraz. P301 + P310 PRI ZAUŽITJU: takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P331 NE izzvati bruhanja. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "18,97 €",
      "badge": "Zaščita tekstila",
      "sku": "DZ-CP052",
      "brand": "CarPro",
      "compatibility": "tekstil, kabrio strehe, sedeži, obloge, preproge, oblačila in obutev",
      "orderNote": "100 ml; približna pokrivnost 3 m² in obstojnost do enega leta.",
      "checkoutAmount": 1897,
      "searchTerms": "CarPro CQuartz C.Quartz Fabric Coat 2.0 100ml nano hidrofobna zaščita tekstila tkanine",
      "image": "images/products/carpro-cquartz-fabric-coat-100ml.avif",
      "imageAlt": "CarPro C.Quartz Fabric Coat 2.0 100ml",
      "theme": "linear-gradient(135deg, #0ea5e9, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Sam's Fabric Protectant 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Sam's Detailing Fabric Protectant je zaščitni premaz, narejen na osnovi solventov, za vse notranje in zunanje tekstilne površine. Odličen je za zaščito površin po čiščenju saj s tem preprečite oz. zmanjšate nabiranje umazanije. Varen je za uporabo na vseh notranjih tekstilnih površinah. Zelo je primeren tudi za zaščito kabrio streh.\n\nNavodila za uporabo:\nSredstvo vedno nanašajte na predhodno očiščeno in suho površino. Nanesite Fabric Protectant v tankem in enakomernem sloju ter pustite, da se posuši. V kolikor sredstvo nanašate na kabrio streho in pride v stik z karoserijo ga obrišite preden se posuši.\n\nVarnostni napotki:\nP102 Hraniti zunaj dosega otrok. P302 + P352 – PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P264 – Po uporabi temeljito umiti roke. P332 + P313 – Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo.",
      "price": "17,95 €",
      "badge": "Zaščita tekstila",
      "sku": "DZ-CP057",
      "brand": "Sam's Detailing",
      "compatibility": "notranje in zunanje tekstilne površine ter kabrio strehe",
      "orderNote": "500 ml; zaščitni premaz na osnovi solventov.",
      "checkoutAmount": 1795,
      "searchTerms": "Sam's Detailing Fabric Protectant 500ml zaščita tekstila tkanine kabrio streha",
      "image": "images/products/sam-s-fabric-protectant-500ml.avif",
      "imageAlt": "Sam's Fabric Protectant 500ml",
      "theme": "linear-gradient(135deg, #a855f7, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Tornador Foam Z-011S",
      "category": "orodja",
      "categoryLabel": "Orodja",
      "description": "Unikatna čistilna pištola Tornador ustvarja bogato peno med čiščenjem. Omogoča, da svoje najljubše čistilo spremenite v gosto in dolgotrajno peno. Pištolo lahko uporabljamo za notranje in zunanje čiščenje vozila, za njeno delovanje pa potrebujemo kompresor. Pena, ki jo ustvarja, je tako čvrsta, da ne polzi niti po navpičnih površinah. Poleg pištole sta v kompletu še dva nastavka, ki ju lahko uporabljamo po želji. Pištola je primerna za profesionalne in domače uporabnike.",
      "price": "139,97 €",
      "badge": "Penilna pištola",
      "sku": "DZ-CP053",
      "brand": "Tornador",
      "compatibility": "notranje in zunanje čiščenje vozila s kompresorjem",
      "orderNote": "Komplet vključuje čistilno pištolo in dva nastavka; za delovanje je potreben kompresor.",
      "checkoutAmount": 13997,
      "searchTerms": "Tornador Foam Z-011S Z011S čistilna penilna pištola pena kompresor",
      "image": "images/products/tornador-foam-z-011.avif",
      "imageAlt": "Tornador Foam Z-011S penilna čistilna pištola",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "K2 Klima Doktor 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Učinkovita čistilna pena za čiščenje in odstranjevanje bakterij iz prezračevalnih kanalov in klimatskih naprav. Uniči bakterije in plesni ter očisti kanale in celoten klimatski sistem. S posebno oblikovano dolgo cevko, ki je priložena spreju, je primerna za čiščenje težje dostopnih mest. Posebna penasta formula zagotavlja temeljito čiščenje klimatskih naprav doma, prezračevalnih in ogrevalnih sistemov, sanitarnih naprav, vlažilnikov zraka, konvektorjev ter klimatskih sistemov v vozilih. Zagotavlja svež in prijeten vonj ter deluje takoj.\n\nNavodila za uporabo:\n1. Izklopite prezračevanje. 2. Nastavite notranje kroženje. 3. Temperaturo nastavite na minimum in vse skupaj izklopite. 4. Odstranite kabinski filter, ki je običajno pod armaturno ploščo na sovoznikovi strani. 5. Pretresite sprej. 6. Z dolgo cevko sezite globoko v prezračevalni sistem. 7. Po potrebi zamenjajte kabinski filter, kar je priporočljivo. 8. Očistite vsak kanal posebej. 9. Med nanašanjem počasi izvlecite cev. 10. Počakajte 15 minut, zaženite vozilo in klimatsko napravo z notranjim kroženjem. Prezračevanje vklopite na minimum in ga postopoma povečujte do maksimuma. 11. Po približno 10 minutah ugasnite vozilo in klimatsko napravo ponovno nastavite po svojih željah. 12. Vozilo dobro prezračite. OPOZORILO: peno nanašajte zmerno in ne v prevelikih količinah. Višek obrišite s krpo. Posebej pozorni bodite pri sredinskem kanalu, kjer so elektronske naprave vozila; nanos pene v te kanale naj bo minimalen.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. Nevarno: H222 Zelo lahko vnetljiv aerosol. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati meglice, hlapov ali razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Brez primernega prezračevanja se lahko ustvarijo eksplozivni hlapi. Sestavine po Uredbi o detergentih EC 648/2004 < 5 %: neionske površinsko aktivne snovi; parfumi.",
      "price": "6,97 €",
      "badge": "Čiščenje klime",
      "sku": "DZ-CP054",
      "brand": "K2",
      "compatibility": "klimatske naprave in prezračevalni sistemi v vozilih ter prostorih",
      "orderNote": "500 ml; priložena dolga cevka za težje dostopne prezračevalne kanale.",
      "checkoutAmount": 697,
      "searchTerms": "K2 Klima Doktor Doctor 500ml čistilna pena klima prezračevanje bakterije plesen",
      "image": "images/products/k2-klima-doctor.avif",
      "imageAlt": "K2 Klima Doktor 500ml pena za čiščenje klimatskih naprav",
      "theme": "linear-gradient(135deg, #16a34a, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "K2 Polo Cockpit Max 600ml Cherry",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Primeren je za nego in čiščenje armaturnih plošč ter plastičnih površin v vozilih in plovilih. Površinam zagotavlja visok sijaj in jih dlje časa ohranja čiste. Posebno razporejene nano molekule silikona omogočajo prodiranje v globino, kar zagotavlja učinkovitost. Primeren je tudi za lesene površine. Varuje pred prahom, deluje antistatično in se ne blešči moteče. Ima prijeten vonj po češnji.\n\nNavodila za uporabo:\nSredstvo napršite na površino z razdalje 25 cm in obrišite s čisto mikro krpo. Ne pršite po steklih.\n\nVarnostni napotki:\nPred uporabo natančno preberite etiketo in upoštevajte navodila za uporabo. Vsebuje: ogljikovodiki, C6, izoalkani, < 5 % n-heksan; ogljikovodiki, C5-bogati. Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H336 Lahko povzroči zaspanost ali omotico. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P102 Hraniti zunaj dosega otrok. P261 Preprečiti vdihavanje razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P501 Odstraniti vsebino/posodo pri pooblaščenem zbiralcu ali odstranjevalcu nevarnih odpadkov. Brez primernega prezračevanja se lahko ustvarijo eksplozivni hlapi.",
      "price": "5,97 €",
      "badge": "Nega armature",
      "sku": "DZ-CP055",
      "brand": "K2",
      "compatibility": "armaturne plošče ter plastične in lesene površine v vozilih in plovilih",
      "orderNote": "600 ml; antistatično sredstvo z vonjem po češnji.",
      "checkoutAmount": 597,
      "searchTerms": "K2 Polo Cockpit Max 600ml Cherry češnja armatura plastika les sijaj antistatično",
      "image": "images/products/k2-polo-cockpit-max-600ml-cherry.avif",
      "imageAlt": "K2 Polo Cockpit Max 600ml Cherry za nego armaturne plošče",
      "theme": "linear-gradient(135deg, #be123c, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Meguiar's All Purpose Cleaner 710ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Sredstvo za odstranjevanje trdovratne umazanije in maščob tako znotraj kot zunaj motornih vozil. Deluje hitro in učinkovito. Zagotavlja odlične rezultate tudi pri čiščenju preprog in oblog. Vsestransko je uporabno tudi za čiščenje motorjev, platišč, pnevmatik, vinila, gume in kroma. Odlično se obnese tudi pri odstranjevanju insektov.\n\nNavodila za uporabo:\nZunanja uporaba: sredstvo vedno nanašajte na ohlajeno površino in v senci. Površino pred nanosom zmočite z vodo. Napršite sredstvo in počakajte nekaj sekund, nato sperite s čisto vodo. Če madež ni takoj odstranjen, si lahko pomagate s krtačo ali krpo.\n\nNotranja uporaba: sredstvo vedno najprej preizkusite na skritem mestu. Napršite ga na površino in obrišite z mikro krpo.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila za uporabo. Vsebuje: parfumi. Nevarno: H290 Lahko je jedko za kovine. H314 Povzroča hude opekline kože in poškodbe oči. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. P101 Če potrebujete zdravniško pomoč, pokažite embalažo ali etiketo. P102 Hraniti zunaj dosega otrok. P234 Hraniti samo v originalni posodi. P260 Ne vdihavati hlapov ali meglice. P280 Nositi zaščitne rokavice, zaščitno obleko ter zaščito za oči in obraz. P303 + P361 + P353 PRI STIKU S KOŽO (ali lasmi): takoj odstraniti/sleči vsa kontaminirana oblačila. Izprati kožo z vodo/prho. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P310 Takoj poklicati CENTER ZA ZASTRUPITVE ali zdravnika. P301 + P330 + P331 PRI ZAUŽITJU: izprati usta. NE izzvati bruhanja. P405 Hraniti zaklenjeno. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine v skladu z Uredbo 648/2004: < 5 % neionski tenzidi.",
      "price": "18,97 €",
      "badge": "Univerzalno čistilo",
      "sku": "DZ-CP056",
      "brand": "Meguiar's",
      "compatibility": "notranje in zunanje površine vozil, motorji, platišča, pnevmatike, vinil, guma in krom",
      "orderNote": "710 ml; hitro delujoče univerzalno čistilo za notranjo in zunanjo uporabo.",
      "checkoutAmount": 1897,
      "searchTerms": "Meguiar's All Purpose Cleaner APC 710ml univerzalno čistilo maščoba preproge motor platišča",
      "image": "images/products/meguiar-s-all-purpose-cleaner.avif",
      "imageAlt": "Meguiar's All Purpose Cleaner 710ml",
      "theme": "linear-gradient(135deg, #7c3aed, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/angelwax-shield-250ml.avif",
      "name": "Angelwax Shield 250ml",
      "description": "Angelwax Shield je vrhunski zaščitni premaz za vse notranje in zunanje tekstilne površine. Preprečuje nastanek madežev zaradi razlitja tekočin in hrane, dežnih madežev, odlično pa se obnese tudi kot zaščitni premaz za kabrio strehe. Primeren je za zaščito vsega tekstilnih površin v in na vozilu. Zaščitena površina odbija madeže in je precej bolj enostavna za čiščenje. Shield je primeren tudi za zaščito oblazinjenega pohištva, sedežnih garnitur, jedilnih stolov,...\n\nNavodila za uporabo:\nDobro pretresite vsebino. Pred uporabo priporočamo, da površino dobro očistite z Angelwax Absolution čistilom za tekstil in pustite, da se posuši. Za čiščenje težje umazanih površin si pomagajte s ščetko. Napršite Shield po celotni površini, ki jo želite zaščititi in pustite sušiti 12 ur. Pozor! Sredstvo nanašajte v izjemno tankem sloju. Že majhna količina sredstva popolnoma zadostuje za odličen zaščitni sloj. V kolikor boste nanesli preveliko količino sredstva lahko površina postane lepljiva.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila za uporabo. Pozor: H315 Povzroča draženje kože. H319 – Povzroča hudo draženje oči. EUH 208 Vsebuje Acticide MBS. Lahko povzroči alergijski odziv. P280 – Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P302+P352 PRI STIKU S KOŽO: umiti z veliko mila in vode.",
      "price": "22,97 €",
      "badge": "Zaščita tekstila",
      "sku": "DZ-CP058",
      "brand": "Angelwax",
      "compatibility": "notranje in zunanje tekstilne površine, kabrio strehe in oblazinjeno pohištvo",
      "orderNote": "250 ml; zaščitni premaz nanašajte v izjemno tankem sloju.",
      "checkoutAmount": 2297,
      "searchTerms": "Angelwax Shield 250ml zaščita tekstila tkanine kabrio streha impregnacija",
      "requestedImage": "images/products/angelwax-shield-250ml.avif",
      "imageAlt": "Angelwax Shield 250ml zaščitni premaz za tekstil",
      "theme": "linear-gradient(135deg, #2563eb, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/angelwax-absolution-500ml.avif",
      "images": [
        "images/products/angelwax-absolution-500ml.avif"
      ],
      "name": "Angelwax Absolution 500ml",
      "description": "Angelwax Absolution je perfektna rešitev za odstranjevanje vseh trdovratnih madežev v notranjosti vozil in z vseh vrst tapet in tkanin. Vsebuje kompleksne sestavine, ki hitro in učinkovito odstranijo umazanijo, olje in ostale madeže. Notranjost vozila po uporabi ponovno postane lepa in čista in prijetnega vonja.\n\nNavodila za uporabo:\nNapršite sredstvo na madež in podrgnite z mikro krpo ali z krtačko za čiščenje tekstila. Sredstva ni potrebno izpirati.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Vsebuje pomarančevec, sladki, ekstrakti. Lahko povzroči alergijski odziv. Sestavine po Uredbi o detergentih EC 648/2004 < 5%: neionske površinsko aktivne snovi, amfoterne površinsko aktivne snovi, EDTA in njene soli, polikarboksilati, parfumi.",
      "price": "14,97 €",
      "badge": "Čistilo za tekstil",
      "sku": "DZ-CP059",
      "brand": "Angelwax",
      "compatibility": "tapete, tkanine in tekstilne površine v notranjosti vozila",
      "orderNote": "500 ml; pripravljeno za neposredno uporabo brez izpiranja.",
      "checkoutAmount": 1497,
      "searchTerms": "Angelwax Absolution 500ml čistilo tekstil tapete tkanine madeži notranjost",
      "requestedImage": "images/products/angelwax-absolution-500ml.avif",
      "imageAlt": "Angelwax Absolution 500ml čistilo za tekstil",
      "theme": "linear-gradient(135deg, #db2777, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/auto-finesse-verso-1l.avif",
      "name": "Koncentrirano večnamensko čistilo za motor in notranjost, Auto Finesse Verso 1L",
      "description": "Auto Finesse Verso je koncentrirano večnamensko čistilo za čiščenje vseh površin na in v vozilu. Ob pravilnem mešalnem razmerju ga lahko uporabite za razmaščevanje motornega prostora, čiščenje plastik, tekstila, kabrio streh in še in še. Deluje hitro in učinkovito. Ne pušča nikakršnih sledi in je povsem varen za uporabo. Sredstvo je prijetno odišavljeno, zato je zelo primerno za čiščenje notranjosti vozil.\n\nNavodila za uporabo:\nNotranje čiščenje: Sredstvo zredčite z vodo v razmerju 1:10. Napršite ga na mikro krpo in obrišite površino. Za čiščenje težje umazanih mest, napršite direktno na madež. Čiščenje si lahko olajšajte tudi s pomočjo ščetke z mehkimi ščetinami.\nČiščenje tekstila: Sredstvo zredčite z vodo v razmerju 1:7. Napršite ga direktno na površino, podrgnite s ščetko za čiščenje tekstila in obrišite s čisto mikro krpo.\nPlatišča: Sredstvo zredčite z vodo v razmerju 1:5. Napršite na platišče, podrgnite s krtačo in sperite z vodo.\nRazmaščevanje: Sredstvo zredčite v razmerju 1:1. Napršite na površino, pustite delovati par minut, po potrebi podrgnite s krtačo ali čopičem in sperite. Sredstvo se na površini ne sme zasušiti.\n\nVarnostni napotki:\nPOZOR: Povzroča hudo draženje oči. Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "price": "18,97 €",
      "badge": "Večnamensko čistilo",
      "sku": "DZ-CP060",
      "brand": "Auto Finesse",
      "compatibility": "motorni prostor, notranje plastike, tekstil, kabrio strehe in platišča",
      "orderNote": "1 L koncentrata; razmerje redčenja prilagodite površini in stopnji umazanije.",
      "checkoutAmount": 1897,
      "searchTerms": "Auto Finesse Verso 1L APC koncentrirano večnamensko čistilo motor notranjost tekstil platišča",
      "requestedImage": "images/products/auto-finesse-verso-1l.avif",
      "imageAlt": "Auto Finesse Verso 1L koncentrirano večnamensko čistilo",
      "theme": "linear-gradient(135deg, #0d9488, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/gyeon-q2-fabric-coat-400ml.avif",
      "name": "SiO2 zaščitni premaz za tekstil, Gyeon Q2 Fabric Coat 500ml",
      "description": "Gyeon Q2M je učinkovit zaščitni premaz za vse tipe tkanin. Ustvarja odporen in izjemno hidrofoben sloj. Gyeon Q2M Fabric je izdelan iz naprednih SiO2 delcev, kateri se vežejo z vlakni in ustvarjajo do 6 mesečno zaščito. Fabric Coat ustvarja močan, neviden zaščitni sloj, kateri varuje tkanine pred umazanijo, tekočinami ter ščiti pred škodljivimi UV žarki, kateri povzročajo bledenje površine. 80ml Fabric Coat-a je dovolj za zaščito enega kvadratnega metra tkanine. Poraba je lahko različna glede na vrsto tkanine. Površine zaščitene z Fabric Coat-om so lažje za vzdrževanje. Zelo primeren je tudi za zaščito oz. impregnacijo kabrio streh.\n\nPrednosti:\n- Enostaven za nanos, le napršite in razmažete\n- Zelo hidrofoben – odbija tekočine\n- Primeren za uporabo na sedežih, tepihih in tapetah\n- Odličen za zaščito kabrio streh\n- Dodani UV blokerji preprečujejo bledenje tkanin\n- Varen za uporabo tudi na najobčutljivejših materialih\n- Obstojnost premaza je cca. 6 mesecev\n\nTehnične specifikacije:\n- Vsebnost alkohola: ga ni\n- Pokrivnost: 80ml/1m2\n\nNavodila za uporabo:\nGyeon Q2 Fabric Coat nanašajte v toplem, suhem in dobro prezračevanem prostoru ter ne na neposredni sončni svetlobi. Površina mora biti pred nanosom premaza čista in popolnoma suha. Enakomerno razpršite sredstvo po površini in pustite 30 minut, da se premaz posuši. Ko je premaz popolnoma suh, nanesite še dodaten sloj, da zagotovite maksimalno zaščito. Če premaz nanesete na drugo površino kot tekstil, ga takoj obrišite z mikro krpo.\n\nVarnostni napotki:\nNEVARNO: Zelo lahko vnetljiva tekočina in hlapi. Pri zaužitju in vstopu v dihalne poti je lahko smrtno. Povzroča draženje kože. Povzroča hude poškodbe oči. Lahko povzroči zaspanost ali omotico. Škoduje organom pri dolgotrajni ali ponavljajoči se izpostavljenosti. Strupeno za vodne organizme, z dolgotrajnimi učinki. Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. Hraniti zunaj dosega otrok. Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. Ne vdihavati prahu/dima/plina/meglice/hlapov/razpršila. PRI ZAUŽITJU: takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. NE izzvati bruhanja. Odstraniti vsebino/posodo v skladu z lokalnimi predpisi.",
      "price": "55,97 €",
      "badge": "SiO2 zaščita tekstila",
      "sku": "DZ-CP061",
      "brand": "Gyeon",
      "compatibility": "sedeži, tepihi, tapete, tkanine in kabrio strehe",
      "orderNote": "500 ml; pokrivnost približno 80 ml/m² in obstojnost približno 6 mesecev.",
      "checkoutAmount": 5597,
      "searchTerms": "Gyeon Q2 Q2M Fabric Coat 500ml SiO2 hidrofobna zaščita tekstila kabrio streha",
      "requestedImage": "images/products/gyeon-q2-fabric-coat-400ml.avif",
      "imageAlt": "Gyeon Q2 Fabric Coat 500ml SiO2 zaščitni premaz za tekstil",
      "theme": "linear-gradient(135deg, #7c3aed, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/k2-lotar-pro-1l.avif",
      "name": "Nizko peneče sredstvo za ekstrakcijsko čiščenje tekstila, K2 Lotar Pro 1L",
      "description": "K2 Lotar Pro je novo moderno, nizko peneče sredstvo za ekstrakcijsko čiščenje notranjosti vozil: sedežev, tepihov in tapet. Učinkovito odstranjuje vso trdovratno umazanijo in pri tem oddaja prijeten vonj. Primeren je za ročno in strojno nanašanje. Deluje hitro in učinkovito. Odstranjuje tudi neprijetne vonjave in najtrdovratnejše madeže. Primeren je za uporabo na vseh barvah tekstila. Poleg tega primeren za uporabo tudi z Tornador čistilnimi pištolami. Zaradi svojih sestavin nima le čistilnega učinka, temveč tekstil tudi osveži. Sredstvo je močno koncentrirano zato, ga je potrebno redčiti z vodo. Poleg navadnega tekstila je primeren tudi za čiščenje alkantare, velurja in ostalih bolj delikatnih površin.\n\nNavodila za uporabo:\nSredstvo je koncentrirano in ga je pred uporabo potrebno redčiti z vodo. Zredčite ga v razmerju odvisno od umazanije. Raztopino nalijte v globinski sesalec, razpršilko ali Tornador pištolo ter ga nanesite na površino. Pri čiščenju si lahko pomagate tudi z krtačo ali gobo.\n\nRedčenje:\n- Umazani avtomobilski sedeži in tepihi: 1:10 -1:15\n- Stoli in sedežne garniture: 1:25-1:50\n- Zelo umazane tkanine in odstranjevanje madežev: 1:3-1:10\n\nSušenje očiščenih sedežev je odvisno od temperature. Po navadi traja 3-6 ur. Uporaba tople vode pospeši proces sušenja. Za bolj delikatne površine kot je alkantara priporočamo redčenje z vodo v razmerju od 1:40 do 1:60.\n\nVarnostni napotki:\nVsebuje: Kvaterne amonijeve spojine di-C8-10-alkildimetil, kloridi; Maščobni alkohol, etoksiliran. Nevarno: H314 Povzroča hude opekline kože in poškodbe oči. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P301 + P330 + P331 PRI ZAUŽITJU: izprati usta. NE izzvati bruhanja. P303 + P361 + P353 PRI STIKU S KOŽO (ali lasmi): Takoj sleči vsa kontaminirana oblačila. Izprati kožo z vodo/prho. P304 + P340 PRI VDIHAVANJU: Prenesti osebo na svež zrak in jo pustiti v udobnem položaju, ki olajša dihanje. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine po Uredbi o detergentih EC 648/2004 5% - 15%: EDTA in njene soli; < 5%: neionske površinsko aktivne snovi; konzervansi, parfumi.",
      "price": "7,97 €",
      "badge": "Ekstrakcijsko čistilo",
      "sku": "DZ-CP062",
      "brand": "K2",
      "compatibility": "sedeži, tepihi, tapete, alkantara, velur in druge tekstilne površine",
      "orderNote": "1 L koncentrata; primerno za globinske sesalce, razpršilke in Tornador pištole.",
      "checkoutAmount": 797,
      "searchTerms": "K2 Lotar Pro 1L nizko peneče ekstrakcijsko globinsko čistilo tekstil alkantara velur Tornador",
      "images": [
        "images/products/k2-lotar-pro-1l.avif",
        "images/products/k2-lotar-pro-1l (1).avif"
      ],
      "imageAlt": "K2 Lotar Pro 1L nizko peneče ekstrakcijsko čistilo",
      "theme": "linear-gradient(135deg, #dc2626, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/k2-skiron-250ml.avif",
      "name": "K2 Skiron 250ml",
      "description": "K2 Skiron je učinkovit odstranjevalec neprijetnih vonjav. Ne da le zakrije neprijeten vonj, temveč ga tudi odstrani. Odstranjuje neprijetne vonjave organskih madežev kot so slaščice, živalski iztrebki, sadje, urin, sledi zažganin, nikotin in še in še. Sredstvo je izredno enostavno za uporabo. Primeren je za vozila kakor tudi za dom.\n\nNavodila za uporabo:\nSredstvo enostavno napršimo na vir neprijetnega vonja in njegovo okolico. Pred uporabo priporočamo test na skriti površini da preverimo kako se sredstvo obnaša na površini.\n\nVarnostni napotki:\nP102 Hranimo izven dosega otrok.",
      "price": "3,97 €",
      "badge": "Odstranjevalec vonjav",
      "sku": "DZ-CP063",
      "brand": "K2",
      "compatibility": "vozila, tekstilne površine in dom",
      "orderNote": "250 ml; pripravljeno za neposredno uporabo.",
      "checkoutAmount": 397,
      "searchTerms": "K2 Skiron 250ml odstranjevalec nevtralizator neprijetnih vonjav vozilo dom nikotin urin",
      "imageAlt": "K2 Skiron 250ml odstranjevalec neprijetnih vonjav",
      "theme": "linear-gradient(135deg, #2563eb, #111827)"
    },
    {
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "image": "images/products/auto-finesse-hide-leather-conditioner-500ml.avif",
      "name": "Auto Finesse Hide Leather Conditioner 500ml",
      "description": "Auto Finesse Hide Leather Conditioner je bogata zaščitna krema za vse usnjene površine. Za seboj ne pušča sijočega videza in mastne površine. Redna uporaba kreme poživlja in obnavlja usnje ter preprečuje staranje in popokanje. Za seboj pušča prijeten in naraven vonj po usnju.\n\nNavodila za uporabo:\nPred uporabo dobro pretresite. Pred nanosom kreme, površino dobro očistite z Auto Finesse Hide Leather čistilom. Vtrite manjšo količino kreme v površino z penastim ali mikro fibra aplikatorjem. Pustite, da se krema vpije in ostanek nato obrišite s kvalitetno in čisto krpo.\n\nVarnostni napotki:\nP102 Hraniti izven dosega otrok.",
      "price": "17,97 €",
      "badge": "Zaščita usnja",
      "sku": "DZ-CP064",
      "brand": "Auto Finesse",
      "compatibility": "vse usnjene površine",
      "orderNote": "500 ml; za nego in zaščito usnjenih površin.",
      "checkoutAmount": 1797,
      "searchTerms": "Auto Finesse Hide Leather Conditioner 500ml balzam krema nega zaščita usnja",
      "imageAlt": "Auto Finesse Hide Leather Conditioner 500ml krema za usnje",
      "theme": "linear-gradient(135deg, #a16207, #111827)"
    },
    {
      "name": "Gtechniq W2 Universal Cleaner 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Večnamensko čistilo W2 je najmočnejše čistilo v ponudbi Gtechniq. Z lahkoto odstranjuje madeže, kot so sledi pisala, madeži hrane in močna umazanija. Super čistilo lahko uporabite za odstranjevanje madežev z materialov, kot so tkanine, motorni prostori, pnevmatike in preproge. Ta zelo vsestranski izdelek se lahko uporablja v čisti obliki za odpravljanje trdovratnih madežev ali pa se lahko razredči. Ta izdelek ni priporočljiv za vzdrževalno čiščenje in ni primeren za uporabo na koži. Za tovrstno uporabo priporočamo Gtechniq I2 ali Gtechniq W5.\n\nNavodila za uporabo:\nPred uporabo dobro pretresite in si nadenite rokavice. Uporabljajte stran od neposredne sončne svetlobe. Za močno umazanijo uporabljajte čistilo, za splošno čiščenje v razmerju 5 : 1, za blago umazanijo pa v razmerju do 10 : 1. Razpršite neposredno na površino in pustite delovati 3–5 minut. Ostanke sperite z vodo in po potrebi postopek ponovite. V skrajnih primerih uporabite krpo iz mikrovlaken ali krtačo. Shranjujte v hladnem in suhem prostoru.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila za uporabo. Hraniti zunaj dosega otrok. Pozor: H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P332 + P313 Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo.",
      "price": "12,97 €",
      "badge": "Večnamensko čistilo",
      "sku": "DZ-CP065",
      "brand": "Gtechniq",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1297,
      "searchTerms": "gtechniq w2 universal cleaner 500ml večnamensko čistilo tkanine motor pnevmatike preproge",
      "image": "images/products/gtechniq-w2-universal-cleaner-concentrate-500ml.avif",
      "requestedImage": "images/products/gtechniq-w2-universal-cleaner-concentrate-500ml.avif",
      "imageAlt": "Gtechniq W2 Universal Cleaner 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Gtechniq W5 Citrus All Purpose Cleaner 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "W5 je biorazgradljiv, pH nevtralen večnamenski razmaščevalec, kateri brez težav odstranjuje cestno umazanijo in ostanke insektov. Lahko se ga uporablja tudi za čiščenje ostalih površin kot npr. motorni prostor ali čiščenje tekstilnih delov. Sredstvo je močno koncentrirano, redčenje z vodo v razmerju od 1:1–1:10, odvisno od vrste madeža. W5 je zasnovan za učinkovito čiščenje, brez da bi vplival na predhodno nanešene voske, sealante ali občutljive dele vozila (plastike, krom).\n\nNavodila za uporabo:\nW5 lahko uporabite za čiščenje vseh zunanjih in notranjih površin vozila. Sredstvo zredčite v razmerju 1:1–1:10, odvisno od trdovratnosti madeža. Napršite raztopino direktno na madež in pustite delovati 5–10 minut. Ostanek madeža odstranite z mikro krpo ali ga sperite z vodo. Po potrebi postopek ponovite.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila. Pozor: H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P332 + P313 Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo. P362 Sleči kontaminirana oblačila in jih oprati pred ponovno uporabo.",
      "price": "9,97 €",
      "badge": "Večnamensko čistilo",
      "sku": "DZ-CP066",
      "brand": "Gtechniq",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 997,
      "searchTerms": "gtechniq w5 citrus all purpose cleaner 500ml biorazgradljiv ph nevtralen razmaščevalec insekti motor tekstil",
      "image": "images/products/gtechniq-w5-citrus-all-purpose-cleaner-500ml.avif",
      "requestedImage": "images/products/gtechniq-w5-citrus-all-purpose-cleaner-500ml.avif",
      "imageAlt": "Gtechniq W5 Citrus All Purpose Cleaner 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "IGL Ecoclean Multi 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "IGL Ecoclean Multi je biorazgradljivo čistilno in razmaščevalno sredstvo, izdelano po posebni formuli na bazi soje. Je popolnoma varno za uporabo na vseh površinah. Je dovolj močno, da brez težav očisti motorni prostor, pa vendar povsem varno tudi za čiščenje usnja, vinila, svetlih tapet, preprog, gume, kabrio streh, pnevmatik, oblazinjenih delov in drugih površin. Ecoclean Multi lahko brez težav uporabite tudi za čiščenje plovil, letal, avtodomov in doma. Nizko peneča formula omogoča hitrejše odstranjevanje čistila iz tkanin, kar pomeni krajši čas sušenja. Odstranjuje vse vrste umazanije, prah, maščobe, zavorni prah in cestno umazanijo.\n\nNavodila za uporabo:\nSredstvo napršite direktno na umazano površino. Lahko ga napršite tudi na gobico ali krpo, s katero nameravate očistiti površino. Pustite sredstvo delovati nekaj minut. Za čiščenje trdovratnejših madežev si lahko pomagate tudi s krtačo ali čopičem. Ostanek čistila obrišite ali sperite z vodo.\n\nMešalno razmerje:\n- Razmaščevanje 1:1\n- Čiščenje notranjosti 1:5\n\nVarnostni napotki:\nVsebuje: Linalol, (R)-p-menta-1,8-dien, D-Limonen. Nevarno: H319 Povzroča hudo draženje oči. H360 Lahko škoduje plodnosti ali nerojenemu otroku. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P103 Pred uporabo preberite etiketo. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. P308 + P311 Pri izpostavljenosti ali sumu izpostavljenosti: pokličite CENTER ZA ZASTRUPITVE/zdravnika. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo. P405 Hraniti zaklenjeno. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine po Uredbi o detergentih EC 648/2004: <5 % neionske površinsko aktivne snovi, parfum.",
      "price": "16,97 €",
      "badge": "Večnamensko čistilo",
      "sku": "DZ-CP067",
      "brand": "IGL",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1697,
      "searchTerms": "igl ecoclean multi 500ml biorazgradljivo soja razmaščevalec notranjost usnje vinil tekstil motor",
      "image": "images/products/igl-ecoclean-multi-500ml.avif",
      "requestedImage": "images/products/igl-ecoclean-multi-500ml.avif",
      "imageAlt": "IGL Ecoclean Multi 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Auto Finesse Eradicate Engine Degreaser 1L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Auto Finesse Eradicate je izjemno zmogljivo čistilo za odstranjevanje trdovratne umazanije v motornem prostoru. Zasnovan je posebej za odstranjevanje maščob, cestne umazanije in ostalih trdovratnih nesnag. Je izjemno zmogljiv ter obenem popolnoma varen za uporabo na barvanih, plastičnih, lakiranih in gumijastih delih ter delih iz surovega železa. Sredstvo je že pripravljeno za uporabo in ga pred uporabo ni potrebno redčiti z vodo.\n\nNavodila za uporabo:\nČistilo vedno nanašajte na popolnoma ohlajeno površino. Pred nanosom zaščitite vse električne komponente in dovode zraka. Napršite sredstvo na površino in pustite nekaj trenutkov, da začne delovati. Svetujemo, da si pri čiščenju pomagate s čopičem ali krtačo. Površino nato dobro sperite in popolnoma posušite. Za najboljše rezultate svetujemo, da po končanem čiščenju vse plastične dele premažete še z Auto Finesse Dressle ter jim na ta način zagotovite lep tovarniški izgled in zaščito.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo.",
      "price": "16,97 €",
      "badge": "Čistilo motorja",
      "sku": "DZ-CP068",
      "brand": "Auto Finesse",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1697,
      "searchTerms": "auto finesse eradicate engine degreaser 1l čistilo motor motorni prostor razmaščevalec",
      "image": "images/products/auto-finesse-eradicate-engine-degreaser-1l.avif",
      "requestedImage": "images/products/auto-finesse-eradicate-engine-degreaser-1l.avif",
      "imageAlt": "Auto Finesse Eradicate Engine Degreaser 1L",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Auto Finesse Dynamite 1L",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Auto Finesse Dynamite je koncentrirano čistilo za predpranje vseh vrst vozil. Zasnovan je na osnovi citrusov, zato je popolnoma varen za uporabo na vseh površinah. Hitro in enostavno odstranjuje vso večjo cestno umazanijo. Odličen je tudi za odstranjevanje maščob z vratnih tečajev, čiščenje platišč, kolotekov in ostalih mest, kjer se nabira največ umazanije. Ne odstranjuje predhodno nanešenih voskov, sealantov ali keramičnih premazov.\n\nNavodila za uporabo:\nSredstvo zredčite v razmerju 1:5–1:10, odvisno od stanja površine. Z razpršilko nanesite na vozilo in pustite delovati nekaj trenutkov. Ostanek čistila in umazanije nato sperite z visokotlačnim čistilcem. Za odstranjevanje najtrdovratnejše umazanije lahko postopek ponovite ali si pomagate s krtačko ali gobo. Vozilo nato operite še s šamponom za ročno pranje vozil. Čistila nikoli ne nanašajte na neposredni sončni svetlobi ali na segreto vozilo.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem.",
      "price": "13,97 €",
      "badge": "Predpranje",
      "sku": "DZ-CP069",
      "brand": "Auto Finesse",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1397,
      "searchTerms": "auto finesse dynamite 1l citrus predpranje koncentrat platišča koloteki cestna umazanija",
      "image": "images/products/auto-finesse-dynamite-1l.avif",
      "requestedImage": "images/products/auto-finesse-dynamite-1l.avif",
      "imageAlt": "Auto Finesse Dynamite 1L",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Meguiar's Citrus Power Cleaner Plus 946ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Večnamensko čistilo na osnovi citrusov. Uporabno je tako za notranje kot za zunanje čiščenje. Znotraj ga lahko uporabimo za čiščenje tekstila, armaturnih plošč in plastike. Zunaj vozila pa je primerno za čiščenje platišč, plastike, motornega predela ali odstranjevanje cestnega filma. Unikatna formula na bazi citrusov je popolnoma brez topil, zato je varna za uporabo, zaradi citrusov pa bolj učinkovita od konvencionalnih sredstev. Odstranjuje vse vrste nesnag, madežev in maščob. Deluje hitro in učinkovito. Plastenka je ergonomsko oblikovana in opremljena s pršilko, ki zagotavlja enostaven in hiter nanos.\n\nNavodila za uporabo:\nSredstvo je že pripravljeno za uporabo. Enostavno ga napršimo na površino, počakamo nekaj časa in zbrišemo s krpo ali speremo z vodnim curkom. Pri čiščenju si lahko pomagamo s ščetkami ali namenskimi gobami. Po potrebi postopek ponovimo.\n\nVarnostni napotki:\nPozor: H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P332 + P313 Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo. P362 Sleči kontaminirana oblačila in jih oprati pred ponovno uporabo.",
      "price": "23,97 €",
      "badge": "Večnamensko čistilo",
      "sku": "DZ-CP070",
      "brand": "Meguiar's",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 2397,
      "searchTerms": "meguiars citrus power cleaner plus 946ml večnamensko čistilo brez topil notranjost zunanjost platišča motor",
      "image": "images/products/meguiar-s-citrus-power-cleaner-plus-946ml (1).avif",
      "requestedImage": "images/products/meguiar-s-citrus-power-cleaner-plus-946ml (1).avif",
      "imageAlt": "Meguiar's Citrus Power Cleaner Plus 946ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "SGCB Degreaser 500ml",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "description": "SGCB Degreaser je ultra moderno in večnamensko razmaščevalno sredstvo za odstranjevanje trdovratne umazanije z lakiranih površin, kolotekov, vratnih tečajev in motornega prostora. Odličen je tudi za odstranjevanje sledi polirnih past in voskov. Izdelek je koncentriran in ga je pred uporabo potrebno redčiti z vodo. Odlikujeta ga širok spekter uporabe ter izjemen učinek čiščenja.\n\nNavodila za uporabo:\nZredčimo z vodo v razmerju 1:10, odvisno od stopnje umazanije. Narejeno raztopino napršite na površino ter si pri čiščenju pomagajte z mikro krpo, čopičem ali ščetko. Pustite delovati nekaj časa ter nato ostanek čistila sperite z vodo ali obrišite z vlažno krpo. Po potrebi postopek ponovite. Sredstvo se na površini ne sme posušiti niti ga ne nanašajte na segreto površino.\n\nVarnostni napotki:\nVsebuje: alkoholi, C9-11, etoksilirani. Nevarno: H315 Povzroča draženje kože. H318 Povzroča hude poškodbe oči. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P280 Nositi zaščitne rokavice/zaščito za oči. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P332 + P313 Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. Sestavine po Uredbi o detergentih EC 648/2004: <5 % neionske površinsko aktivne snovi, <5 % amfoterne površinsko aktivne snovi.",
      "price": "9,97 €",
      "badge": "Razmaščevalec",
      "sku": "DZ-SP03",
      "brand": "SGCB",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 997,
      "searchTerms": "sgcb degreaser 500ml razmaščevalec lak koloteki tečaji motor polirna pasta vosek",
      "image": "images/products/shiny-garage-red-devil-degreaser-1l.avif",
      "requestedImage": "images/products/shiny-garage-red-devil-degreaser-1l.avif",
      "imageAlt": "SGCB Degreaser 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "K2 Pro DPF Cleaner 500ml",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "description": "Profesionalno čistilo za regeneracijo umazanih partikularnih (DPF) filtrov v dizelskih motorjih. Odstranjuje karbonske depozite in saje, ki se naberejo v filtru, brez demontaže filtra. Hiter, enostaven in učinkovit za uporabo. Obnovi originalne parametre motorja: poveča moč, zmanjšuje izgorevanje in odpravlja napake na DPF filtru. Po uporabi povsem izhlapi in ne pušča nikakršnih sledi.\n\nNavodila za uporabo:\nPred uporabo ohladite motor. Sprostite pritisk v temperaturnem senzorju. Dobro pretresite. Cevko vstavite skozi odprtino do filtra in izpraznite celotno pločevinko za en filter. Napršite 3–5-krat, vmes pustite, da se čistilo vpije v filter (približno 5 sekund). Namestite temperaturni senzor ali senzor za pritisk. Zaženite motor in ga pustite delovati v prostem teku vsaj 15 minut. Nato priporočamo vožnjo vsaj 30 minut.\n\nVarnostni napotki:\nPred uporabo natančno preberite etiketo in navodila za uporabo. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine/isker/odprtega ognja/vročih površin. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Posoda je pod tlakom: ne preluknjajte ali sežigajte je niti, ko je prazna. P412 Ne izpostavljati temperaturam nad 50 °C/122 °F. Sestavine po Uredbi o detergentih EC 648/2004: <5 % neionske površinsko aktivne snovi.",
      "price": "18,29 €",
      "badge": "Čistilo DPF",
      "sku": "DZ-SP02",
      "brand": "K2",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1829,
      "searchTerms": "k2 pro dpf cleaner 500ml tehnični sprej čistilo filter trdih delcev dizel regeneracija saje",
      "image": "images/products/k2-pro-dpf-cleaner-500ml.avif",
      "requestedImage": "images/products/k2-pro-dpf-cleaner-500ml.avif",
      "imageAlt": "K2 Pro DPF Cleaner 500ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "K2 Bakrena mast v spreju 400ml",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "description": "Temperaturno odporna in hitro sušeča bakrena mast v spreju. Zmanjšuje trenje med kovinskimi deli, preprečuje krčenje ter raztezanje. Varuje vijake, matice in ležaje pred korozijo. Odporna je na vodo in zunanje vplive. Izboljša tesnjenje zunanjih priključkov. Delovna temperatura je med –40 °C in +1100 °C. Odlična za montažo zavor.\n\nNavodila za uporabo:\nPred uporabo dobro pretresite (približno 3 minute). Nanesite z razdalje 5–10 cm.\n\nVarnostni napotki:\nVsebuje: ogljikovodiki, C7, n-alkani, izoalkani, ciklični. Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H336 Lahko povzroči zaspanost ali omotico. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P260 Ne vdihavati meglice/hlapov/razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "8,97 €",
      "badge": "Bakreno mazivo",
      "sku": "DZ-SP01",
      "brand": "K2",
      "compatibility": "univerzalno za nego in vzdrževanje vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 897,
      "searchTerms": "k2 bakrena mast sprej 400ml tehnični sprej mazivo zavore vijaki matice ležaji korozija 1100",
      "image": "images/products/k2-bakrena-mast-v-spreju-400ml.avif",
      "requestedImage": "images/products/k2-bakrena-mast-v-spreju-400ml.avif",
      "imageAlt": "K2 Bakrena mast v spreju 400ml",
      "theme": "linear-gradient(135deg, #0f766e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Profesionalni osvežilec zraka z vonjem limone, K2 Cayon Lemon 700ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Profesionalni osvežilec zraka z zelo intenzivno aromo. Primeren za uporabo v vozilih, plovilih, letalih, prostorih,... Skrbno izbrana mešanica vonjev napolni prostor z dolgotrajnim in aromatičnim vonjem po limoni.\n\nNavodila za uporabo:\nOsvežilec napršite po notranjosti prostora. Za dolgotrajnejši vonj, ga lahko nanesete tudi na oblazinjene dele. V tem primeru, ga vedno najprej preizkusite na skritem mestu.\n\nVarnostni napotki:\nNevarno: H225 Lahko vnetljiva tekočina in hlapi. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. EUH208 Vsebuje Citral; Pomarančevec, sladki, ekstrakti; Ekstrakt limone; Geranil acetat. Lahko povzroči alergijski odziv. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P273 Preprečiti sproščanje v okolje. P302 + P352 PRI STIKU S KOŽO: umiti z veliko vode. P403 + P235 Hraniti na dobro prezračevanem mestu. Hraniti na hladnem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "price": "9,97 €",
      "badge": "Osvežilec zraka",
      "sku": "DZ-CP082",
      "brand": "K2",
      "compatibility": "univerzalno za nego in osvežitev notranjosti vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 997,
      "searchTerms": "k2 cayon lemon deocar osvežilec zraka limona 700ml notranjost vozila plovila letala prostori",
      "image": "images/products/k2-deocar-lemon-700ml.avif",
      "requestedImage": "images/products/k2-deocar-lemon-700ml.avif",
      "imageAlt": "K2 Cayon Lemon 700ml osvežilec zraka",
      "theme": "linear-gradient(135deg, #facc15, #166534)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Antistatičen premaz za notranje plastične površine, Auto Finesse Spritz 500ml",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Auto Finesse Spritz je UV zaščitni, antistatični premaz za vse notranje plastične površine. Površinam povrača naravni videz in jih ne masti. Zaradi vodne osnove ne povzroča poškodb in bledenja površine. Vozilo po čiščenju prijetno odišavi. Sredstvo je primerno za vse uporabnike, ki so ljubitelji mat videza notranjosti vozil.\n\nNavodila za uporabo:\nPred uporabo dobro pretresite. Rahlo napršite na površino in s čisto mikro krpo razmažite po celotni površini. Krpo nato obrnite in s čisto stranjo obrišite do suhega.\n\nVarnostni napotki:\nP102 Hraniti izven dosega otrok",
      "price": "14,97 €",
      "badge": "Notranja plastika",
      "sku": "DZ-CP083",
      "brand": "Auto Finesse",
      "compatibility": "univerzalno za notranje plastične površine vozila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 1497,
      "searchTerms": "auto finesse spritz 500ml antistatičen premaz uv zaščita notranje plastične površine mat videz notranjost vozila",
      "image": "images/products/auto-finesse-spritz-500ml.avif",
      "images": [
        "images/products/auto-finesse-spritz-500ml.avif",
        "images/products/auto-finesse-spritz-500ml (1).avif"
      ],
      "requestedImage": "images/products/auto-finesse-spritz-500ml.avif",
      "imageAlt": "Auto Finesse Spritz 500ml antistatičen premaz",
      "theme": "linear-gradient(135deg, #0ea5e9, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Blag komplet za čiščenje in nego usnja, Deturner Leather Set",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "description": "Detrurner Leather Set je komplet za čiščenje in nego usnjenih površin. Vsebuje vse kar potrebujete za varno in učinkovito čiščenje vseh usnjenih površin.\n\nVsebina kompleta:\n1x Čistilo za usnje 250ml\n1x Premaz za usnje 250ml\n1x Krtačka za čiščenje usnja\n1x Aplikator iz mikro vlaken za nanos\n1x Mikrrpa za brisanje\n\nDeturner Leather Cleaner:\nPopolnoma varno in učinkovito sredstvo za čiščenje usnjenih površin v vozilu. Izdelek je pripravljen za uporabo in opremljen z pršilko za ustvarjenje pene, kar omogoča učinkovito čiščenje površine in zagotavlja, da se produkt ne vpije v površino. Ustvarja izjemno čisto in ne svetlečo površino. Primerno je za vse vrste usnjenih površin. Za dnevno uporabo, ga lahko redčimo z vodo v razmerju 1:1.\n\nVarnostni napotki:\nPozor: H319 Povzroča hudo draženje oči. P102 Hraniti zunaj dosega otrok. P103 – Pred uporabo preberite etiketo. P264 Po uporabi temeljito umiti roke. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Sestavine po Uredbi o detergentih EC 648/2004 < 5%: anionske površinsko aktivne snovi, < 5% amfoterne površinsko aktivne snovi.\n\nDeturner Leather Protector:\nSredstvo za zaščito in obnovo vseh vrst usnjenih površin. Sredstvo povrača usnjene površine nazaj v prvotno stanje. Skrb za usnje je enako kot skrb za kožo. Formula z naravnimi sestavinami nahrani usnje in mu povrne mehkobo, obenem pa mu nudi dolgotrajno zaščito. Sredstvo usnje vlaži in s tem zmanjša možnost popokanja in sušenja. Unikatna formula je suha na otip, površina po nanosu postane gladka, vozilo pa zadiši po usnju. Zagotavlja odlično UV zaščito, ki preprečuje popokanje in bledenje usnja.\n\nVarnostni napotki:\nP102 Hraniti zunaj dosega otrok.\n\nNavodila za uporabo:\nPovršino pred čiščenjem posesajte, da odstranite vse večje delce umazanije. Nanesite čistilo direktno na ščetko ter površino dobro skrtačite. Čistite sekcijsko, nikoli čistila ne nanašajte na celo površino naenkrat. Ostanek čistila obrišite s priloženo mikro krpo ter z ravnimi gibi/brisanjem. Ko smo površino učistili nanesemo še zaščitno kremo. Pred uporabo plastenko dobro pretresite. Kremo nanesite na aplikator iz mikro vlaken ali čisto mikro krpo in jo z enakomernimi krožnimi gibi razmažite po površini. Počakajte 2 minuti in nato ostanek kreme obrišite s čisto mikro krpo. Pri starejših ali slabše ohranjenih površinah priporočamo nanos dodatnega sloja. Ni primerna za nanos na semiš.",
      "price": "28,97 €",
      "badge": "Nega usnja",
      "sku": "DZ-CP084",
      "brand": "Deturner",
      "compatibility": "univerzalno za usnjene površine v vozilu",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 2897,
      "searchTerms": "deturner leather set komplet čiščenje nega usnja cleaner protector krtačka aplikator mikro krpa 250ml",
      "image": "images/products/deturner-leather-set.avif",
      "requestedImage": "images/products/deturner-leather-set.avif",
      "imageAlt": "Deturner Leather Set komplet za čiščenje in nego usnja",
      "theme": "linear-gradient(135deg, #92400e, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Brezkontaktno lepilo v spreju, K2 Tapiflex 400ml",
      "price": "8,17 €",
      "sku": "DZ-SP04",
      "description": "K2 Tapiflex je univerzalno brezkontaktno lepilo v spreju. Zahvaljujoč visoko kvalitetnim sestavinam je izredno učinkovit. Idealna izbira za lepljenje tekstila, pene, plastike, kovine, stekla, lesa, gume, papirja,... Odlikuje ga enostavna uporaba in hitro delovanje. Pločevinka je opremljena s posebno šobo, ki jo lahko rotiramo, tako delo postane še enostavnejše in učinkovitejše.\n\nNavodila za uporabo:\nPred uporabo površine, ki jih želimo lepiti, dobro očistimo in razmastimo. Pretresemo pločevinko (ca. 2–3 minute). Napršimo na površino iz razdalje 15–20 cm. Počakamo, da hlapi ca. 3–5 minut in površine dobro pritisnemo skupaj. Na porozne materiale nanesemo več lepila. Po uporabi pločevinko obrnemo na glavo in pritisnemo sprožilec ter tako očistimo šobo.\n\nVarnostni napotki:\nVsebuje: Ogljikovodiki, C6-C7, n-alkani, izoalkan, ciklični, <5% n-heksan. Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H336 Lahko povzroči zaspanost ali omotico. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P261 Ne vdihavati hlapov. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50°C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "images": [
        "images/products/k2-tapiflex-400ml.avif",
        "images/products/k2-tapiflex-400ml (1).avif",
        "images/products/k2-tapiflex-400ml (2).avif",
        "images/products/k2-tapiflex-400ml (3).avif"
      ],
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 817,
      "searchTerms": "brezkontaktno lepilo v spreju k2 tapiflex 400ml k2 tehnični sprej avto",
      "image": "images/products/k2-tapiflex-400ml.avif",
      "requestedImage": "images/products/k2-tapiflex-400ml.avif",
      "imageAlt": "Brezkontaktno lepilo v spreju, K2 Tapiflex 400ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Sprej za hitro popravilo pnevmatike, K2 Bond Tire Doktor 350ml",
      "price": "7,97 €",
      "sku": "DZ-SP05",
      "description": "Izdelek za hitro popravilo počene pnevmatike. Zelo uporaben v izrednih razmerah. Omogoča hitro nadaljevanje poti brez menjave pnevmatike. Deluje hitro in učinkovito. Izdelek, ki je potreben v vsakem avtomobilskem prtljažniku.\n\nNavodila za uporabo:\nČe je mogoče, odstranite \"žebelj\" iz poškodovane gume. Ventil na gumi mora biti v poziciji 12h. Privijte cev TIRE DOKTORJA na ventil gume in pritisnite gumb na spreju. Polnilo držite pokonci. Guma bo napolnjena v minuti. Izpraznite celotno dozo. Guma mogoče ne bo videti napolnjena, vendar z njo lahko vozimo cca. 5 km (max 35 km/h).\n\nVarnostni napotki:\nNevarno: H222 Zelo lahko vnetljiv aerosol. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Pri nezadostnem prezračevanju lahko hlapi tvorijo eksplozivno mešanico z zrakom. Sestavine po Uredbi o detergentih EC 648/2004 < 5%: EDTA in njene soli, neionske površinsko aktivne snovi, polikarboksilati; parfumi, konzervansi (Methylchloroisothiazolinone, Methylisothiazolinone)",
      "images": [
        "images/products/k2-tire-doctor.avif",
        "images/products/k2-tire-doctor (1).avif",
        "images/products/k2-tire-doctor (2).avif"
      ],
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 797,
      "searchTerms": "sprej za hitro popravilo pnevmatike k2 bond tire doktor 350ml k2 tehnični sprej avto",
      "image": "images/products/k2-tire-doctor.avif",
      "requestedImage": "images/products/k2-tire-doctor.avif",
      "imageAlt": "Sprej za hitro popravilo pnevmatike, K2 Bond Tire Doktor 350ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Profesionalni sprej odvijač, K2 Perfect Vulcan 500ml",
      "price": "7,97 €",
      "sku": "DZ-SP06",
      "description": "Posebna formula s sintetičnim grafitom MoS2 in K2 careflonom zagotavlja enkratno prodiranje in tako osvobaja tudi najbolj korodirane elemente. Deluje hitro in učinkovito. Po uporabi zagotavlja korozijsko odpornost in mazanje pri nizkih in visokih temperaturah. Ne vsebuje silikona.\n\nNavodila za uporabo:\nNapršite na korodirane elemente in počakajte nekaj minut. Odvijte vijak. V izrednih primerih napršite in počakajte nekaj ur ter ponovno odvijte.\n\nVarnostni napotki:\nVsebuje: Ogljikovodiki, C9‐C11, n‐alkani, izoalkani, ciklični, < 2% aromatov. Nevarno: H222 Zelo lahko vnetljiv aerosol. H336 Lahko povzroči zaspanost ali omotico. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. EUH066 Ponavljajoča izpostavljenost lahko povzroči nastanek suhe ali razpokane kože. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Brez primernega prezračevanja se lahko ustvarijo eksplozivni hlapi.",
      "image": "images/products/k2-vulcan.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 797,
      "searchTerms": "profesionalni sprej odvijač k2 perfect vulcan 500ml k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-vulcan.avif",
      "imageAlt": "Profesionalni sprej odvijač, K2 Perfect Vulcan 500ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Čistilo za električne kontakte, K2 Pro Contact Spray 400ml",
      "price": "6,97 €",
      "sku": "DZ-SP07",
      "description": "Čisti in razmaščuje električne dele kot so vtiči, odklopniki, kabli, kontakti, varovalke. Preprečuje vžig, deluje pa tudi kot protikorozijska zaščita pred vlago in rjo. Preprečuje izgubo napetosti. Poveča zanesljivost električnega sistema v vozilih. Ščiti električne elemente (kable, kontakte, vtiče, varovalke) pred oksidacijo in rjavenjem.\n\nNavodila za uporabo:\nPred uporabo pretresite. Napršite sredstvo na želeno mesto in obrišite s krpo. Ne uporabljajte na lakiranih kablih in tuljavah - ta izdelek topi.\n\nVarnostni napotki:\nVsebuje: Nafta (zemeljsko olje), obdelana z vodikom, lahka; propan-2-ol. Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. H336 Lahko povzroči zaspanost ali omotico. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P260 Ne vdihavati meglice/hlapov/razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Brez primernega prezračevanja se lahko ustvarijo eksplozivni hlapi. HOS - Kategorija in mejna vrednost: B(e) 840 g/l. Ta proizvod vsebuje: 714,8 g/l HOS.",
      "image": "images/products/k2-kontakt-sprej.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 697,
      "searchTerms": "čistilo za električne kontakte k2 pro contact spray 400ml k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-kontakt-sprej.avif",
      "imageAlt": "Čistilo za električne kontakte, K2 Pro Contact Spray 400ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Profesionalno mazivo za ležaje, K2 LT43 Mast za ležaje 400ml",
      "price": "5,97 €",
      "sku": "DZ-SP08",
      "description": "Profesionalno mazivo za vrteče se elemente, ki delujejo pod visokim tlakom. K2 LT-43 je odlično mazivo za kroglične in drsne ležaje. Izpodriva vlago, zmanjšuje trenje in podaljšuje življenjsko dobo ležajev.\n\nNavodila za uporabo:\nPred uporabo dobro pretresemo in napršimo na površino. Mazivo po nekaj minutah zagotovi obliko, ki nudi maksimalno zaščito. V kolikor je potrebno, presežek obrišemo s krpo.\n\nVarnostni napotki:\nVsebuje: Ogljikovodiki, C6-C7, n-alkani, izoalkani, ciklični. Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H336 Lahko povzroči zaspanost ali omotico. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P260 Ne vdihavati meglice/hlapov/razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "image": "images/products/k2-lt43-mast-za-lezaje-400ml.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 597,
      "searchTerms": "profesionalno mazivo za ležaje k2 lt43 mast za ležaje 400ml k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-lt43-mast-za-lezaje-400ml.avif",
      "imageAlt": "Profesionalno mazivo za ležaje, K2 LT43 Mast za ležaje 400ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Pasta za poliranje ventilov, K2 Mega Grind",
      "price": "7,97 €",
      "sku": "DZ-SP09",
      "description": "Profesionalna pasta za poliranje ventilov in sedežev ventilov. Zagotavlja fino in gladko površino. Odstranjuje rjo, depozite in nepravilnosti. Primerna je za ročno in strojno uporabo.\n\nNavodila za uporabo:\nManjšo količino paste nanesemo med ventil in sedež ventila. Poliramo tako, da ventil vrtimo s čim večjo hitrostjo, zato priporočamo uporabo vrtalnega stroja. Ostanek paste obrišemo s krpo. Po koncu predlagamo še čiščenje s čistilom za zavore.\n\nVarnostni napotki:\nEUH208 Vsebuje; tetrahidro-1,3,4,6-tetrakis(hidroksimetil)imidazo[4,5-d]imidazol-2,5(1H,3H)-dion. Lahko povzroči alergijski odziv. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke.",
      "image": "images/products/k2-mega-grind.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 797,
      "searchTerms": "pasta za poliranje ventilov k2 mega grind k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-mega-grind.avif",
      "imageAlt": "Pasta za poliranje ventilov, K2 Mega Grind",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Sprej za lažji zagon motorja, K2 Turbo Samostart 400ml",
      "price": "7,30 €",
      "sku": "DZ-SP010",
      "description": "Učinkovito sredstvo za lažji zagon tudi v najtežjih razmerah do -54 °C. Vsebuje posebne mikro delce, ki mažejo notranje dele v kritičnih razmerah. Primeren je za vse vrste motorjev in agregatov.\n\nNavodila za uporabo:\nOdpremo zaboj, kjer je zračni filter vozila in sredstvo zmerno napršimo na filter. Zapremo zaboj in zaženemo vozilo. Opozorilo: upoštevamo navodila proizvajalca vozila.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. Vsebuje: dietil eter. Nevarno: H222 Zelo lahko vnetljiv aerosol. H302 Zdravju škodljivo pri zaužitju. H315 Povzroča draženje kože. H336 Lahko povzroči zaspanost ali omotico. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. EUH019 Lahko tvori eksplozivne perokside. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P264 Po uporabi temeljito umiti roke. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "image": "images/products/k2-super-start.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 730,
      "searchTerms": "sprej za lažji zagon motorja k2 turbo samostart 400ml k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-super-start.avif",
      "imageAlt": "Sprej za lažji zagon motorja, K2 Turbo Samostart 400ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Zaščitni vosek za votle dele karoserije, K2 Cavity Wax 500ml",
      "price": "9,63 €",
      "sku": "DZ-SP10",
      "description": "Sredstvo na osnovi voska za dolgotrajno antikorozijsko zaščito votlih delov karoserij vozil (vrata, pragovi, boki, paneli,...). Ščiti pred vodo, soljo in rjo. Odlične sposobnosti vpijanja in izjemna obstojnost. Izredno enostaven nanos na površine. Ne odteka iz vertikalnih površin. Prozorne barve, ne škoduje barvi, laku, gumi ali plastiki.\n\nNavodila za uporabo:\nPred uporabo dobro pretresemo. Površina mora biti pred nanosom suha in čista. Nanašamo skozi obstoječe luknje na vozilu. V kolikor je potrebno, naredimo novo luknjo v velikosti cevke. Ne nanašamo na motor, zavore in izpuh.\n\nVarnostni napotki:\nVsebuje: Ogljikovodiki, C6-C7, n-alkani, izoalkani, ciklični, < 5% n-Heksan; Ogljikovodiki, C9-C12, n-alkani, izoalkani, ciklični, aromatski (2-25%). Pozor: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H336 Lahko povzroči zaspanost ali omotico. H372 Škoduje organom pri dolgotrajni ali ponavljajoči se izpostavljenosti. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P260 Ne vdihavati razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P273 Preprečiti sproščanje v okolje. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "image": "images/products/k2-cavity-wax-500ml.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 963,
      "searchTerms": "zaščitni vosek za votle dele karoserije k2 cavity wax 500ml k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-cavity-wax-500ml.avif",
      "imageAlt": "Zaščitni vosek za votle dele karoserije, K2 Cavity Wax 500ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Čistilo za uplinjače in ventile, K2 Pro Carb Intake Valve Cleaner 400ml",
      "price": "6,97 €",
      "sku": "DZ-SP011",
      "description": "Čistilo za hitro in učinkovito čiščenje uplinjačev, ventilov, injektorjev, EGR ventilov in kompletnega sistema za gorivo v bencinskih motorjih. Odstranjuje vse vrste onesnaženj kot so ogljikovi ostanki, prah in ostalo. Ne poškoduje lambda sonde in katalizatorja. Lahko ga uporabljamo za dvo- in štiritaktne motorje. Ustvarja protikorozijsko zaščito. Izboljša izgorevanje ter moč in omejuje izpust emisij.\n\nNavodila za uporabo:\nPred uporabo pretresite.\nRAZSTAVLJENI DELI: Napršite površino z razdalje 15–20 cm.\nNERAZSTAVLJENI DELI: UPLINJAČ: Odstranite zračni filter. Zaženite motor. Napršite sredstvo na uplinjač. Počasi povečujte obrate motorja za 3–5 minut. LOPUTE: Napršite sredstvo v sesalni sistem. Motor mora biti topel in ugasnjen. Zaženite motor in povečujte obrate 3–5 minut. INJEKTOR: Pred tankanjem napršite sredstvo v rezervoar za cca. 15 sekund. Nato dotočite cca. 20 L goriva.\n\nVarnostni napotki:\nVsebuje: Nafta (zemeljsko olje), težka razžvepljena z vodikom. Nevarno: H222 Zelo lahko vnetljiv aerosol. H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. H336 Lahko povzroči zaspanost ali omotico. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. P102 Hraniti zunaj dosega otrok. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P260 Ne vdihavati razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi. Brez primernega prezračevanja se lahko ustvarijo eksplozivni hlapi.",
      "image": "images/products/k2-cistilo-za-vplinjace.avif",
      "category": "tehnicni-spreji",
      "categoryLabel": "Tehnični spreji",
      "badge": "Tehnični sprej",
      "brand": "K2",
      "compatibility": "univerzalno za uporabo pri vozilih",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutAmount": 697,
      "searchTerms": "čistilo za uplinjače in ventile k2 pro carb intake valve cleaner 400ml k2 tehnični sprej avto",
      "requestedImage": "images/products/k2-cistilo-za-vplinjace.avif",
      "imageAlt": "Čistilo za uplinjače in ventile, K2 Pro Carb Intake Valve Cleaner 400ml",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Profesionalno čistilo za dekontaminacijo platišč, Labocosmetica Sidero 4,5L",
      "price": "104,97 €",
      "sku": "DZ-CP085",
      "description": "#Sidero je inovativno sredstvo razvito posebaj za profesionalce. Namenjen je dekontaminaciji lakiranih površin, platišč in stekel. Odstranjuje vse ostanke kovinskih delcev, kateri se oprimejo vašega jeklenega konjička in mu kazijo izgled. Kovinski delci so največkrat posledica bližine železnice, kovinske industrije, cestnega onesnaženja in kislega dežja. Varen je za uporabo na vseh zunanjih površinah vozil, tudi plastičnih. Zahvaljujoč ekskluzivni in efektivni mešanici sestavin je Sidero sposoben odstraniti kovinske delce do te mere, da jih enostavno sperete samo z visokotlačnim čistilcem. Sredstvo je zelo primerno tudi za čiščenje platišč. Indikator delovanja se ob stiku s kovinskim delcem obarva rdeče. Posebna F.R.G. tehnologija (Fluid Reverse in Gel) sredstvu omogoča, da deluje kot gelasto sredstvo, vendar z razliko, da ga bistveno lažje speremo s površine. Specialna formula omogoča, da se izredno počasi suši na površini, kar omogoča daljše delovanje in večjo učinkovitost.\n\nNavodila za uporabo:\n#Sidero zaradi svoje visoke koncentracije lahko redčimo z vodo v razmerju do 1:4. Za bolj kontaminirane površine uporabljamo nerazredčenega. Za najbolj efektivno delovanje priporočamo nanos sredstva na čisto in suho vozilo. Sredstvo napršite na površino in počakajte, da odreagira. V primeru zelo trdovratne kontaminacije si lahko pomagate tudi z uporabo polirnega plastelina, mikro krpe ali gobice. Vozilo dobro sperite in obrišite do suhega.\n\nVarnostni napotki:\nVsebuje: sodium mercaptoacetate. Pozor: H302 Zdravju škodljivo pri zaužitju. H317 Lahko povzroči alergijski odziv kože. P102 Hraniti zunaj dosega otrok. P261 Ne vdihavati meglice/hlapov/razpršila. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P301+P312 PRI ZAUŽITJU: Ob slabem počutju pokličite CENTER ZA ZASTRUPITVE/zdravnika. P333+P313 Če nastopi draženje kože ali se pojavi izpuščaj: poiščite zdravniško pomoč/oskrbo. P330 Izprati usta. P302+P352 PRI STIKU S KOŽO: Umiti z veliko vode in mila.",
      "image": "images/products/Labocosmetica-sidero-45l.avif",
      "brand": "Labocosmetica",
      "badge": "Dekontaminacija",
      "compatibility": "univerzalno za zunanje površine vozil",
      "checkoutAmount": 10497,
      "searchTerms": "labocosmetica sidero 4,5l profesionalno čistilo dekontaminacija platišč kovinski delci",
      "imageAlt": "Labocosmetica Sidero 4,5L profesionalno čistilo za dekontaminacijo",
      "theme": "linear-gradient(135deg, #7c3aed, #111827)",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "requestedImage": "images/products/Labocosmetica-sidero-45l.avif"
    },
    {
      "name": "K2 Sigma Aero Pro 600ml",
      "price": "9,97 €",
      "sku": "DZ-CP086",
      "description": "K2 SIGMA AERO PRO je hitro čistilno sredstvo za pnevmatike v spreju, namenjeno osvežitvi, poliranju in ohranjanju pnevmatik, gume in plastičnih komponent. Površinam povrne globoko, intenzivno barvo, poudari naravno črnino gume in pnevmatikam pusti svež in privlačen videz že v trenutku nanosa. Ta izdelek je bil razvit za hitro in priročno vzdrževanje. Aerosolna oblika omogoča hiter nanos izdelka na površino pnevmatike. Sredstvo lahko pustite na površini brez brisanja za intenzivnejši učinek mokre pnevmatike ali pa ga nanesete z mikrovlaknasto krpo ali aplikatorjem za bolj umirjen, satenast zaključek. K2 SIGMA AERO PRO je idealen tako za redno vzdrževanje avtomobila kot za pripravo vozila za prodajo, razstavo ali fotografiranje. Posebna formula izdelka poudarja naravno črnino gume, zagotavlja dolgotrajno svežo in dobro vzdrževano pnevmatiko ter jo ščiti pred bledenjem, UV-sevanjem in vremenskimi vplivi. Prav tako pušča hidrofoben učinek, ki zmanjšuje oprijem vode in umazanije ter pomaga ohranjati estetski videz pnevmatik dlje časa.\n\nK2 SIGMA AERO PRO je praktično sredstvo za čiščenje pnevmatik v spreju, ki združuje hitro delovanje, enostavno nanašanje in profesionalno osveženo pnevmatiko. Prijeten vonj po mandlju še izboljša izkušnjo.\n\nPrednosti:\n• hitro sredstvo za čiščenje pnevmatik, gume in plastike\n• deluje kot osvežilno in negovalno sredstvo za gumijaste površine\n• obnavlja globoko, intenzivno barvo\n• omogoča satenast zaključek ali učinek mokre pnevmatike\n• pušča hidrofoben učinek\n• pomaga zaščititi pnevmatike pred matiranjem, UV-sevanjem in vremenskimi vplivi\n• omogoča hiter in priročen nanos\n• lahko se pusti brez brisanja ali pa se razmaže z mikrovlaknom ali aplikatorjem\n• ima prijeten vonj po mandlju\n\nNavodila za uporabo:\nPred uporabo dobro pretresite. Izdelek nanesite na čisto, suho bočnico pnevmatike, pri čemer pločevinko držite približno 15–20 cm stran. Za učinek mokre pnevmatike ga pustite brez brisanja. Za satenast zaključek površino obrišite z mikrovlakneno krpo. Opomba: Izdelka ne nanašajte na tekalno plast pnevmatike. Ne pršite po zavornih ploščicah, zavornih diskih ali drugih sestavnih delih zavornega sistema.\n\nVarnostni napotki:\nNevarno: Zelo vnetljiv aerosol. Posoda je pod tlakom: pri segrevanju lahko poči. Hraniti izven dosega otrok. Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Ne kaditi. Ne pršiti v odprt ogenj ali drug vir vžiga. Ne preluknjajte ali sežigajte, niti po uporabi. Izogibajte se vdihavanju razpršila. Uporabljajte samo na prostem ali v dobro prezračevanem prostoru. Zaščitite pred sončno svetlobo. Ne izpostavljajte temperaturam nad 50 °C. Vsebino/posodo odvrzite v zabojnik za odpadke. Ponavljajoča izpostavljenost lahko povzroči suhost ali razpokanje kože.",
      "image": "images/products/k2-sigma-aero-pro-600ml.avif",
      "brand": "K2",
      "badge": "Nega pnevmatik",
      "compatibility": "univerzalno za pnevmatike, gumo in zunanje plastične površine",
      "checkoutAmount": 997,
      "searchTerms": "k2 sigma aero pro 600ml čistilo nega pnevmatik guma plastika sprej",
      "imageAlt": "K2 Sigma Aero Pro 600ml sredstvo za nego pnevmatik",
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "requestedImage": "images/products/k2-sigma-aero-pro-600ml.avif"
    },
    {
      "name": "Loščilo za plastiko v spreju, K2 Bono 300ml",
      "price": "4,97 €",
      "sku": "DZ-CP087",
      "description": "Sredstvo za povrnitev leska zunanjim plastičnim, gumijastim in drugim umetnim površinam na vozilu. Deluje popolnoma neodvisno od barve površine. Varuje pred atmosferskimi onesnaženji in deluje antistatično.\n\nNavodila za uporabo:\nVozilo dobro očistimo s šamponom in posušimo. Pred nanosom dozo dobro pretresemo in napršimo na površino. Sredstvo se hitro suši. V kolikor je plastika izredno izsušena, postopek ponovimo. Priporočamo, da plastiko še prebrišete z mehko čisto krpo.\n\nVarnostni napotki:\nPred uporabo dobro preberite navodila in etiketo na plastenki. Vsebuje: Ogljikovodiki, C6, izoalkani, <5% n-heksan. Nevarno: H222 Zelo lahko vnetljiv aerosol. H336 Lahko povzroči zaspanost ali omotico. H411 Strupeno za vodne organizme, z dolgotrajnimi učinki. H229 Posoda je pod tlakom: lahko eksplodira pri segrevanju. EUH066 Ponavljajoča izpostavljenost lahko povzroči nastanek suhe ali razpokane kože. P251 Ne preluknjajte ali sežigajte je niti, ko je prazna. P410 + P412 Zaščititi pred sončno svetlobo. Ne izpostavljati temperaturam nad 50 °C/122 °F. P211 Ne pršiti proti odprtemu ognju ali drugemu viru vžiga. P210 Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P501 Odstraniti vsebino/posodo pri pooblaščenem zbiralcu ali odstranjevalcu nevarnih odpadkov in odpadne embalaže.",
      "image": "images/products/k2-bono.avif",
      "brand": "K2",
      "badge": "Zunanja plastika",
      "compatibility": "univerzalno za zunanje plastične, gumijaste in umetne površine",
      "checkoutAmount": 497,
      "searchTerms": "k2 bono 300ml loščilo plastika sprej guma zunanje površine antistatično",
      "imageAlt": "K2 Bono 300ml loščilo za plastiko v spreju",
      "theme": "linear-gradient(135deg, #2563eb, #111827)",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "requestedImage": "images/products/k2-bono.avif"
    },
    {
      "name": "Visoko peneč šampon za predpranje, Onewax Frothy Snow Foam 1000ml",
      "price": "15,97 €",
      "sku": "DZ-CP088",
      "description": "Onewax Frothy je visokopeneče predpranje za uporabo s penomati ali v ročni razpršilki. Zaradi svojih sestavin tvori gosto peno, ki na površini ostane dlje časa. Kljub svoji moči čiščenja je nežen do površine in ne odstranjuje predhodno nanešenih voskov, sealantov in ostalih zaščit.\n\nNavodila za uporabo:\nPred nanosom vozilo dobro sperite z visokotlačnim čistilcem, da odstranite trde delce. Nanašajte na hladno površino in ne pustite, da se na površini zasuši. Za uporabo v penomatu priporočamo mešalno razmerje 1:10 do 1:20. Za uporabo v ročni razpršilki priporočamo mešalno razmerje 1:30 do 1:100.\n\nVarnostni napotki:\nVsebuje: alkoholi, C12-14, etoksilirani, sulfati, natrijeve soli. Nevarno: H315 Povzroča draženje kože. H318 Povzroča hude poškodbe oči. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "image": "images/products/onewax-frothy-snow-foam-1000-ml.avif",
      "brand": "Onewax",
      "badge": "Predpranje",
      "compatibility": "univerzalno za zunanje površine vozil",
      "checkoutAmount": 1597,
      "searchTerms": "onewax frothy snow foam 1000ml visoko peneč šampon pena predpranje penomat",
      "imageAlt": "Onewax Frothy Snow Foam 1000ml šampon za predpranje",
      "theme": "linear-gradient(135deg, #06b6d4, #1e3a8a)",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "requestedImage": "images/products/onewax-frothy-snow-foam-1000-ml.avif"
    },
    {
      "name": "Luksuzna pena za predpranje vozil, IGL Ecoclean Blizzard 500ml",
      "price": "17,97 €",
      "sku": "DZ-CP089",
      "description": "IGL Ecoclean Blizzard je ultimativna pena za pranje oziroma predpranje vozil. Zagotavlja luksuzno izkušnjo pranja z izjemnim učinkom, saj njegova ekskluzivna formula z izjemno lahkoto prebije napetost na površini in enostavno odstrani nesnage s površine. Omogoča enostaven dvig nečistoč, katere sila enostavno odstranimo. Omogoča izjemno učinkovito predpranje in zagotavlja izjemen sijaj na površini. Skrbno izbrane osnovne sestavine in izjemna koncentriranost produkta zagotavljajo boljšo pokritost in boljši učinek globinskega čiščenja ob znatno manjši porabi.\n\nNavodila za uporabo:\nZredčite Ecoclean Blizzard z vodo v razmerju 1:150 (odvisno od stanja vozila). Z nastavkom za peno (foam lance) nanesite sredstvo na celotno vozilo. Pustite delovati 4 do 5 minut in nato sperite z vodo. Sredstva ne uporabljajte na neposredni sončni svetlobi ter preprečite, da se le-to zasuši.\n\nVarnostni napotki:\nNevarno: H315 Povzroča draženje kože. H318 Povzroča hude poškodbe oči. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P264 Po uporabi temeljito umiti roke. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P332 + P313 Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo. P362 + P364 Sleči kontaminirana oblačila in jih oprati pred ponovno uporabo. P501 Odstraniti vsebino/posodo pri pooblaščenem zbiralcu ali odstranjevalcu nevarnih odpadkov.",
      "image": "images/products/igl-ecoclean-blizzard-500ml.avif",
      "brand": "IGL",
      "badge": "Predpranje",
      "compatibility": "univerzalno za zunanje površine vozil",
      "checkoutAmount": 1797,
      "searchTerms": "igl ecoclean blizzard 500ml luksuzna pena predpranje vozil foam lance",
      "imageAlt": "IGL Ecoclean Blizzard 500ml pena za predpranje vozil",
      "theme": "linear-gradient(135deg, #0891b2, #312e81)",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "requestedImage": "images/products/igl-ecoclean-blizzard-500ml.avif"
    },
    {
      "name": "Varno čistilo za insekte in trdovratno umazanijo, Gyeon Q2M Bug & Grime 500ml",
      "price": "12,97 €",
      "sku": "DZ-CP090",
      "description": "Gyeon Bug & Grime Remover je učinkovito in varno čistilo za odstranjevanje trdovratnih madežev na laku, kot so cestna umazanija in ostanki insektov. Bug & Grime Remover je izjemno varen za uporabo in preizkušen na vseh občutljivih površinah, tudi surovem aluminiju in kromu. Je zelo enostaven za uporabo: le napršite, počakate in sperete z visokotlačnim čistilcem.\n\nNavodila za uporabo:\nVozilo sperite z visokotlačnim čistilcem, da odstranite vse večje delce umazanije. Napršite na onesnaženo površino, počakajte par minut in sperite. Sredstva ne uporabljajte na vročih površinah ali neposredni sončni svetlobi. Sredstvo se na površini ne sme zasušiti.\n\nVarnostni napotki:\nVsebuje: metanol; 2-butoksietanol, butil glikol, butil kelosolve, tetranatrijev etilendiaminotetraacetat. Nevarno: H302+H332 Zdravju škodljivo pri zaužitju in vdihavanju. H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. H370 Škoduje organom. P101 Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati pare/aerosola. P308+P311 Pri izpostavljenosti ali sumu izpostavljenosti: Pokličite CENTER ZA ZASTRUPITVE/zdravnika. P405 Hraniti zaklenjeno. P501 Odstranjevanje odpadnih snovi v skladu z uradnimi predpisi.",
      "image": "images/products/gyeon-q2m-bug-grime-500ml.avif",
      "brand": "Gyeon",
      "badge": "Odstranjevanje insektov",
      "compatibility": "univerzalno za lak, aluminij, krom in druge zunanje površine",
      "checkoutAmount": 1297,
      "searchTerms": "gyeon q2m bug grime 500ml čistilo insekti trdovratna cestna umazanija",
      "imageAlt": "Gyeon Q2M Bug & Grime 500ml čistilo za insekte",
      "theme": "linear-gradient(135deg, #16a34a, #111827)",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "requestedImage": "images/products/gyeon-q2m-bug-grime-500ml.avif"
    },
    {
      "name": "Peneče čistilo za notranje površine vozil, CarPro Inside 1L",
      "price": "29,97 €",
      "sku": "DZ-CP091",
      "brand": "CarPro",
      "badge": "Notranjost",
      "checkoutAmount": 2997,
      "image": "images/products/carpro-inside-1l.avif",
      "imageAlt": "CarPro Inside 1L peneče čistilo za notranje površine vozil",
      "theme": "linear-gradient(135deg, #16a34a, #111827)",
      "compatibility": "vinil, plastika, usnje, tekstil, les in druge notranje površine",
      "searchTerms": "carpro inside 1l peneče čistilo notranjost vinil plastika usnje tekstil",
      "description": "CarPro Inside je učinkovito čistilo za notranje površine vozil, kot so vinil, plastike, usnje in ostale površine. S pomočjo visoko penečih površinsko aktivnih snovi in nežnih detergentov Inside enostavno odstranjuje umazanijo, pot, olja in ostala onesnaženja. Sredstvo je odišavljeno, zato po čiščenju v vozilu ostane prijeten vonj. Inside je dovolj močan, da odstrani tudi najtrdovratnejšo umazanijo, obenem pa dovolj nežen, da ne bo poškodoval niti najobčutljivejših materialov v vozilu. Inside lahko uporabljate tudi za čiščenje oblazinjenega pohištva, usnjenih oblačil, lesa in vinila. Površina po čiščenju dobi čist in tovarniški izgled.\n\n*Pršilna glava ni vključena.\n\nNavodila za uporabo:\nPred uporabo dobro pretresite. Sredstvo lahko uporabljate čisto ali ga po potrebi redčite z vodo v razmerju 1:1 (za redno čiščenje). Napršite na umazano površino. Podrgnite s pomočjo ščetke ali mikro krpe in nato ostanek sredstva obrišite z vlažno mikro krpo. Po potrebi postopek ponovite. Ne pustite na površini dlje kot 5 minut.\n\nVarnostni napotki:\nPred uporabo preberite navodila za uporabo. Vsebuje: metanol, alkoholi, C10-16, etoksilirani, sulfati, natrijeve soli, tetranatrijev etilendiaminotetraacetat, (R)-p-menta-1,8-dien, D-limonen. Nevarno: H302 Zdravju škodljivo pri zaužitju. H332 Zdravju škodljivo pri vdihavanju. H315 Povzroča draženje kože. H317 Lahko povzroči alergijski odziv kože. H370 Škoduje organom. H412 Škodljivo za vodne organizme, z dolgotrajnimi učinki. P102 Hraniti zunaj dosega otrok. P260 Ne vdihavati hlapov/razpršila. P271 Uporabljati le zunaj ali v dobro prezračevanem prostoru. P280 Nositi zaščito za oči/zaščito za obraz. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P310 Takoj pokličite CENTER ZA ZASTRUPITVE ali zdravnika. P308 + P313 PRI izpostavljenosti ali sumu izpostavljenosti: poiščite zdravniško pomoč/oskrbo. P405 Hraniti zaklenjeno. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Odstranjevalec sledi črnila in pisal, KochChemie Tinten- & Kuli-Ex 250ml",
      "price": "14,97 €",
      "sku": "DZ-CP092",
      "brand": "KochChemie",
      "badge": "Notranjost",
      "checkoutAmount": 1497,
      "image": "images/products/kochchemie-tinten-kuli-ex-250ml.avif",
      "imageAlt": "KochChemie Tinten- & Kuli-Ex 250ml odstranjevalec sledi črnila in pisal",
      "theme": "linear-gradient(135deg, #f97316, #111827)",
      "compatibility": "tekstilne in plastične površine ter ploščice",
      "searchTerms": "kochchemie tinten kuli ex 250ml črnilo pisalo tekstil plastika ploščice",
      "description": "Odstranjevalec vodotopnega črnila in sledi pisal iz tekstilnih in plastičnih površin ter ploščic. Kombinacija posebnih topil in detergentov varno in učinkovito odstrani sledi črnil. Tinten- & Kuli-Ex ne vsebuje halogeniranih ogljikovodikov in je prijeten za uporabo zahvaljujoč prijetni pomarančni aromi.\n\nNavodila za uporabo:\nSredstvo nanesite na površino s pomočjo mikro krpe. Nežno odstranjujte ostanek črnila, brez prevelikega pritiska in drgnjenja. Za odstranjevanje trdovratnejših madežev postopek ponovite. Po končanem odstranjevanju površino očistite še z ustreznim čistilom (za plastiko, usnje ali tekstil). Usnjene površine obvezno zaščitite še s kremo za usnje.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila. H226 – Zelo lahko vnetljiva tekočina in hlapi. H319 – Povzroča hudo draženje oči. H317 – Lahko povzroči alergijski odziv kože. H336 – Lahko povzroči zaspanost ali omotico. H412 – Škodljivo za vodne organizme, z dolgotrajnimi učinki. P210 – Hraniti ločeno od vročine/isker/odprtega ognja/vročih površin. – Kajenje prepovedano. P261 – Ne vdihavati prahu/dima/plina/meglice/hlapov/razpršila. P280 – Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P312 – Ob slabem počutju pokličite CENTER ZA ZASTRUPITVE ali zdravnika.",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Večnamensko čistilo za notranjost, Chemical Guys Total Interior Cleaner & Protectant 473ml",
      "price": "19,97 €",
      "sku": "DZ-CP093",
      "brand": "Chemical Guys",
      "badge": "Notranjost",
      "checkoutAmount": 1997,
      "image": "images/products/chemical-guys-total-interior-cleaner-protectant-473ml.avif",
      "imageAlt": "Chemical Guys Total Interior Cleaner & Protectant 473ml",
      "theme": "linear-gradient(135deg, #eab308, #111827)",
      "compatibility": "steklo, ekrani, usnje, vinil, tekstil, plastika, les, krom in guma",
      "searchTerms": "chemical guys total interior cleaner protectant 473ml notranjost uv zaščita",
      "description": "Chemical Guys Total Interior Cleaner & Protectant je večnamensko sredstvo, ki očisti in zaščiti vse notranje površine vozil. Varen in primeren je za uporabo na armaturnih ploščah, vetrobranskih steklih, ekranih, usnju, vinilu, tapetah in oblazinjenih delih, plastiki, lesu, kromu, gumi in še in še. Ne le, da površino očisti, temveč jo tudi dezinficira. Za seboj ne pušča nikakršnih sledi in madežev, ampak ohranja OEM-videz. Nežna formula je primerna tudi za čiščenje najobčutljivejših materialov. Dodani zaščitni delci preprečujejo bledenje in razbarvanje površine zaradi škodljivih UV-žarkov. Sredstvo je narejeno na vodni osnovi in ne pušča oljnatih madežev na tekstilu.\n\nNavodila za uporabo:\nSredstvo napršite na mikro krpo ali neposredno na površino, ki jo nameravate očistiti. Površino dobro obrišite, da odstranite vse sledi sredstva.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila. Vsebuje dišavo. Lahko povzroči alergijski odziv. EUH210 Varnostni list na voljo na zahtevo. P102 Hraniti zunaj dosega otrok. P264 Po uporabi temeljito umiti roke. P301 + P312 + P330 PRI ZAUŽITJU: ob slabem počutju pokličite CENTER ZA ZASTRUPITVE ali zdravnika. Izprati usta. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P501 Odstraniti vsebino/posodo v skladu z nacionalnimi predpisi.",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Koncentrirano čistilo z vonjem po lubenici, Sam's All Purpose Cleaner 500ml",
      "price": "12,97 €",
      "sku": "DZ-CP094",
      "brand": "Sam's Detailing",
      "badge": "Večnamensko čistilo",
      "checkoutAmount": 1297,
      "image": "images/products/sam-s-all-purpose-cleaner-500ml.avif",
      "imageAlt": "Sam's All Purpose Cleaner 500ml koncentrirano čistilo z vonjem po lubenici",
      "theme": "linear-gradient(135deg, #ec4899, #166534)",
      "compatibility": "notranje in zunanje površine vozil",
      "searchTerms": "sams all purpose cleaner 500ml apc lubenica koncentrat notranjost zunanjost",
      "description": "Koncentrirano večnamensko čistilo za čiščenje praktično vseh površin tako v notranjosti kot zunanjosti vozila. Je prijetno odišavljeno z vonjem po lubenici. Širok razpon mešalnih razmerij omogoča uporabo na skoraj vseh površinah, kot so motorni prostor, plastike, vratni tečaji, tkanine, koloteki in še in še. Ker za seboj ne pušča nikakršnih sledi, je prav mogoče, da bo Sam's All Purpose Cleaner postal vaše najljubše čistilo.\n\nMešalno razmerje:\n10:1 za uporabo v notranjosti vozil\n7:1 za čiščenje sedežev in ostalih oblazinjenih delov\n5:1 za čiščenje kolotekov in platišč\n1:1 za čiščenje bolj umazanih površin v motornem prostoru in vratnih tečajev\n\nVarnostni napotki:\nPozor: H315 – Povzroča draženje kože. H319 – Povzroča hudo draženje oči. P264 – Po uporabi temeljito umiti roke. P281 – Uporabiti predpisano osebno zaščitno opremo. P305 + P351 + P338 – PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. Nadaljujte z izpiranjem. P332 + P313 – Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo.",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Univerzalno čistilo za notranjost in zunanjost, Shiny Garage All Around APC 1L",
      "price": "10,97 €",
      "sku": "DZ-CP095",
      "brand": "Shiny Garage",
      "badge": "Večnamensko čistilo",
      "checkoutAmount": 1097,
      "image": "images/products/shiny-garage-all-around-apc-1l.avif",
      "imageAlt": "Shiny Garage All Around APC 1L univerzalno čistilo za notranjost in zunanjost",
      "theme": "linear-gradient(135deg, #22c55e, #111827)",
      "compatibility": "plastične, gumijaste in tekstilne notranje ter zunanje površine",
      "searchTerms": "shiny garage all around apc 1l univerzalno čistilo notranjost zunanjost koncentrat",
      "description": "Shiny Garage All Around APC je univerzalno večnamensko čistilno sredstvo za čiščenje vseh notranjih in zunanjih površin. Za seboj ne pušča nikakršnih sledi in je primerno za uporabo na vseh plastičnih, gumijastih in tekstilnih površinah. Njegove inovativne sestavine omogočajo, da umazanija enostavno odstopi od površine, nato pa jo zlahka odstranimo. Detergent je visoko koncentriran, zato je tudi izjemno ekonomičen.\n\nNavodila za uporabo:\nZredčite od 30 do 200 ml čistila z 1 l vode, odvisno od stopnje umazanije. Narejeno raztopino napršite na površino ter si pri čiščenju pomagajte z mikro krpo, čopičem ali ščetko. Ostanek čistila sperite z vodo ali obrišite z vlažno krpo. Po potrebi postopek ponovite. Sredstvo se na površini ne sme posušiti.\n\nVarnostni napotki:\nPozor: H315 Povzroča draženje kože. H319 Povzroča hudo draženje oči. P102 Hraniti zunaj dosega otrok. P280 Nositi zaščitne rokavice/zaščitno obleko/zaščito za oči/zaščito za obraz. P302 + P352 PRI STIKU S KOŽO: umiti z veliko mila in vode. P305 + P351 + P338 PRI STIKU Z OČMI: previdno izpirajte z vodo nekaj minut. Odstranite kontaktne leče, če jih imate in če to lahko storite brez težav. P332 + P313 Če nastopi draženje kože: poiščite zdravniško pomoč/oskrbo. Nadaljujte z izpiranjem. P337 + P313 Če draženje oči ne preneha: poiščite zdravniško pomoč/oskrbo. Sestavine po Uredbi o detergentih EC 648/2004: <5 %: neionske površinsko aktivne snovi, EDTA in njene soli; parfumi (linalol, limonen, citral, cinamal).",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "name": "Koncentriran šampon za mat vozila in tekočo gumo, Autosol Matte Shampoo 500ml",
      "price": "15,97 €",
      "sku": "DZ-CP096",
      "brand": "Autosol",
      "badge": "Šampon za mat vozila",
      "checkoutAmount": 1597,
      "image": "images/products/autosol-matte-shampoo-500ml.avif",
      "imageAlt": "Autosol Matte Shampoo 500ml koncentriran šampon za mat vozila in tekočo gumo",
      "theme": "linear-gradient(135deg, #64748b, #111827)",
      "compatibility": "mat lak, folije in tekoča guma",
      "searchTerms": "autosol matte shampoo 500ml koncentriran šampon mat vozila folije tekoča guma ročno pranje",
      "description": "Koncentriran šampon za ročno pranje mat vozil ter folij in tekoče gume. Odlikuje ga izjemna čistilna moč, obenem pa ne poškoduje površine.\n\nNavodila za uporabo:\nVozilo dobro sperite z visokotlačnim čistilcem, da odstranite večje delce umazanije. Šampona nikoli ne uporabljajte na vroči površini ali neposredni sončni svetlobi! Zmešajte cca. 60 ml šampona z 10 L tople vode. S pripravljeno raztopino operite vozilo. Po pranju vozilo sperite s čisto vodo in do suhega obrišite z namensko mikro krpo. Po končanem čiščenju priporočamo še zaščito s katerim izmed mat zaščitnih sredstev.\n\nVarnostni napotki:\nPred uporabo natančno preberite navodila za uporabo. P102 Hraniti izven dosega otrok. Varnostni list je na voljo na zahtevo.",
      "category": "cistila",
      "categoryLabel": "Čistila",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "orderNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false
    },
    {
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "price": "25,97 €",
      "badge": "Zaščita zaslona",
      "brand": "GRIZZ",
      "checkoutAmount": 2597,
      "orderNote": "Komplet za namestitev vsebuje strgalo, dve suhi krpici, štiri pripomočke DustStix in originalno embalažo.",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #111827, #64748b)",
      "name": "GRIZZ MatteScreen za Volkswagen Caddy 5 Discover Pro (2023–2025)",
      "sku": "DZ-PL010",
      "compatibility": "Volkswagen Caddy 5 z zaslonom Discover Pro, letnik 2023–2025",
      "description": "Komplet za namestitev vključuje:\n- 1x strgalo\n- 2x suha krpica\n- 4x DustStix\n- 1x originalna embalaža",
      "searchTerms": "GRIZZ MatteScreen Volkswagen VW Caddy 5 Discover Pro 2023 2024 2025 mat zaščitna folija zaslon DustStix",
      "image": "images/products/grizz-mattescreen-za-volkswagen-caddy-5-discover-pro-2023-2025.avif",
      "requestedImage": "images/products/grizz-mattescreen-za-volkswagen-caddy-5-discover-pro-2023-2025.avif",
      "imageAlt": "GRIZZ MatteScreen za zaslon Volkswagen Caddy 5 Discover Pro"
    },
    {
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "price": "25,97 €",
      "badge": "Zaščita zaslona",
      "brand": "GRIZZ",
      "checkoutAmount": 2597,
      "orderNote": "Komplet za namestitev vsebuje strgalo, dve suhi krpici, štiri pripomočke DustStix in originalno embalažo.",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #111827, #64748b)",
      "name": "GRIZZ MatteScreen za Porsche Macan 7\" (2014–2018)",
      "sku": "DZ-PL011",
      "compatibility": "Porsche Macan s 7-palčnim zaslonom, letnik 2014–2018",
      "description": "Komplet za namestitev vključuje:\n- 1x strgalo\n- 2x suha krpica\n- 4x DustStix\n- 1x originalna embalaža",
      "searchTerms": "GRIZZ MatteScreen Porsche Macan 7 palcev 2014 2015 2016 2017 2018 mat zaščitna folija zaslon DustStix",
      "image": "images/products/grizz-mattescreen-za-porsche-macan-7-2014-2018.avif",
      "requestedImage": "images/products/grizz-mattescreen-za-porsche-macan-7-2014-2018.avif",
      "imageAlt": "GRIZZ MatteScreen za 7-palčni zaslon Porsche Macan"
    },
    {
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "price": "25,97 €",
      "badge": "Zaščita zaslona",
      "brand": "GRIZZ",
      "checkoutAmount": 2597,
      "orderNote": "Komplet za namestitev vsebuje strgalo, dve suhi krpici, štiri pripomočke DustStix in originalno embalažo.",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #111827, #64748b)",
      "name": "GRIZZ MatteScreen za Kia Rio 3 7\" (2011–2017)",
      "sku": "DZ-PL012",
      "compatibility": "Kia Rio 3 s 7-palčnim zaslonom, letnik 2011–2017",
      "description": "Komplet za namestitev vključuje:\n- 1x strgalo\n- 2x suha krpica\n- 4x DustStix\n- 1x originalna embalaža",
      "searchTerms": "GRIZZ MatteScreen Kia Rio 3 7 palcev 2011 2012 2013 2014 2015 2016 2017 mat zaščitna folija zaslon DustStix",
      "image": "images/products/grizz-mattescreen-za-kia-rio-3-7-2011-2017.avif",
      "requestedImage": "images/products/grizz-mattescreen-za-kia-rio-3-7-2011-2017.avif",
      "imageAlt": "GRIZZ MatteScreen za 7-palčni zaslon Kia Rio 3"
    },
    {
      "category": "poliranje-in-zascita",
      "categoryLabel": "Poliranje in zaščita",
      "price": "25,97 €",
      "badge": "Zaščita zaslona",
      "brand": "GRIZZ",
      "checkoutAmount": 2597,
      "orderNote": "Komplet za namestitev vsebuje strgalo, dve suhi krpici, štiri pripomočke DustStix in originalno embalažo.",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #111827, #64748b)",
      "name": "GRIZZ MatteScreen za Renault Clio 4 7\" R-Link (2012–2018)",
      "sku": "DZ-PL013",
      "compatibility": "Renault Clio 4 s 7-palčnim zaslonom R-Link, letnik 2012–2018",
      "description": "Komplet za namestitev vključuje:\n- 1x strgalo\n- 2x suha krpica\n- 4x DustStix\n- 1x originalna embalaža",
      "searchTerms": "GRIZZ MatteScreen Renault Clio 4 7 palcev R-Link 2012 2013 2014 2015 2016 2017 2018 mat zaščitna folija zaslon DustStix",
      "image": "images/products/grizz-mattescreen-za-renault-clio-4-7-r-link-2012-2018.avif",
      "requestedImage": "images/products/grizz-mattescreen-za-renault-clio-4-7-r-link-2012-2018.avif",
      "imageAlt": "GRIZZ MatteScreen za 7-palčni zaslon R-Link Renault Clio 4"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "badge": "Prenosno hidravlično dvigalo",
      "brand": "QuickJack",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "compatibility": "domače garaže, delavnice, detailing studii, dirkališča in delo na terenu",
      "name": "Prenosno hidravlično dvigalo za omejen prostor, QuickJack 6000TL-New",
      "price": "2.113,00 €",
      "sku": "DZ-T010",
      "checkoutAmount": 211300,
      "description": "QuickJack™ 5000TL je novo prenosno dvigalo in ultimativni pripomoček za domača popravila, dirkalne entuziaste, detailing studie in vse ostale, ki želijo storiti več ter imajo omejen prostor. Počnite, kar vam je všeč, hitreje, varneje in enostavneje kot kadarkoli. QuickJack vam krije hrbet. Novo dvigalo omogoča dvig do 61 cm.\n\nPrednosti:\n- nosilnost dvigala 2286 kg\n- dvigovanje od tal do končne višine v manj kot 60 sekundah\n- Avtomatsko dvostopenjsko zaklepanje dvigala med dviganjem preprečuje, da bi se dvigalo spustilo\n- Dvojni sistem zaklepanja, na sredini in na končni višini\n- Prenosna napajalna enota z daljinskim upravljalnikom za enostavno dviganje in spuščanje\n- Uretanska kolesa omogočajo enostavno in gladko premikanje spuščenega dvigala po prostoru\n- 4 m kabel daljinskega upravljalnika\n- Napajalna enota vsebuje vgrajen hidravlični delilnik pretoka za precizno in enakomerno dviganje\n- Odprte rampe za enostaven dostop do podvozja vozila\n- Hitre spojke za hitro in priročno namestitev dvigala\n- Opremljen z držali za enostavno manipulacijo in obešanje\n- Enostavno shranjevanje, ko dvigala ne potrebujete\n- Idealen za menjavo platišč, popravilo zavor ter popravila pod vozilom\n- Nizek profil omogoča uporabo tudi pri večini športnih vozil\n- Hidravlični cilindri imajo integrirane varnostne ventile s hitrostno varovalko\n- Zmogljivi hidravlični cilindri odpravljajo potrebo po vijačnih mehanizmih\n- Integrirane posode za pomoč pri moči povečajo hitrost spuščanja\n- Napajalna enota je zaščitena s kovinsko ploščo za zaščito in enostavno prenašanje\n- Dobavljivo z dvema kompletoma (8 kock) gumijastih kock za lažje dvigovanje ter izboljšano stabilnost in varnost\n- Primerno za delo na terenu, saj v vozilu ne zavzame veliko prostora\n- Komplet vsebuje navodila za uporabo, vzdrževanje in varnostne napotke\n- Dvigalo je prašno barvano\n\nTehnični podatki:\n- Dvigovalna sposobnost: 2268 kg\n- (A) Spuščeno dvigalo: 75 mm\n- (B) Spuščeno dvigalo z nizko kocko: 97 mm\n- (C) Dvignjeno dvigalo: 447 mm\n- (D) Dvignjeno dvigalo z nizko kocko: 467 mm\n- (E) Dvignjeno dvigalo z visoko kocko: 487 mm\n- (F) Dvignjeno dvigalo z obema kockama: 542 mm\n- (G) SUV-adapterji: 516 mm\n- (H) SUV-adapterji (w/pin): 592 mm\n- (I) Največji razmak ramp: 1542 mm\n- (J) Najmanjši razmak ramp: 749 mm\n- (K) Širina rampe: 278 mm\n- (L) Dolžina rampe: 1778 mm\n- Teža rampe: 34 kg\n- Teža napajalne enote: 16 kg\n- Skupna teža: 96 kg\n- Glasnost: < 45 dBA\n\nTehnični podatki napajalne enote:\nMOTOR | HERTZ | KW | PHASE | AMPS\n12-Volt DC | N/A | 0,8 | N/A | 70\n110-Volt AC | 60 | 0,55 | 1 | 10–15\n808-230-Volt AC | 50/60 | 0,55 | 1 | 5–8\n240 Volt AC | 50 | 0,55 | 1 | 4–6",
      "orderNote": "Zaradi teže in dimenzij strošek ter način dostave potrdimo pred odpremo.",
      "searchTerms": "QuickJack 6000TL New 5000TL prenosno hidravlično dvigalo 2268 kg omejen prostor garaža detailing",
      "images": [
        "images/products/quickjack-bl-5000slx.avif",
        "images/products/quickjack-bl-5000slx (1).avif"
      ],
      "image": "images/products/quickjack-bl-5000slx.avif",
      "imageAlt": "Prenosno hidravlično dvigalo QuickJack 6000TL-New"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "badge": "Prenosno hidravlično dvigalo",
      "brand": "QuickJack",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Strošek dostave potrdimo pred odpremo",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #dc2626, #111827)",
      "compatibility": "domače garaže, delavnice, detailing studii, dirkališča in delo na terenu",
      "name": "Prenosno hidravlično dvigalo za omejen prostor, QuickJack 8000TL-New",
      "price": "2.104,50 €",
      "sku": "DZ-T011",
      "checkoutAmount": 210450,
      "description": "QuickJack™ 8000TL je novo prenosno dvigalo in ultimativni pripomoček za domača popravila, dirkalne entuziaste, detailing studie in vse ostale, ki želijo storiti več ter imajo omejen prostor. Počnite, kar vam je všeč, hitreje, varneje in enostavneje kot kadarkoli. QuickJack vam krije hrbet. Novo dvigalo omogoča dvig do 61 cm.\n\nPrednosti:\n- dvigovanje od tal do končne višine v manj kot 60 sekundah\n- Avtomatsko dvostopenjsko zaklepanje dvigala med dviganjem preprečuje, da bi se dvigalo spustilo\n- Dvojni sistem zaklepanja, na sredini in na končni višini\n- Prenosna napajalna enota z daljinskim upravljalnikom za enostavno dviganje in spuščanje\n- Uretanska kolesa omogočajo enostavno in gladko premikanje spuščenega dvigala po prostoru\n- 4 m kabel daljinskega upravljalnika\n- Napajalna enota vsebuje vgrajen hidravlični delilnik pretoka za precizno in enakomerno dviganje\n- Odprte rampe za enostaven dostop do podvozja vozila\n- Hitre spojke za hitro in priročno namestitev dvigala\n- Opremljen z držali za enostavno manipulacijo in obešanje\n- Enostavno shranjevanje, ko dvigala ne potrebujete\n- Idealen za menjavo platišč, popravilo zavor ter popravila pod vozilom\n- Nizek profil omogoča uporabo tudi pri večini športnih vozil\n- Hidravlični cilindri imajo integrirane varnostne ventile s hitrostno varovalko\n- Zmogljivi hidravlični cilindri odpravljajo potrebo po vijačnih mehanizmih\n- Integrirane posode za pomoč pri moči povečajo hitrost spuščanja\n- Napajalna enota je zaščitena s kovinsko ploščo za zaščito in enostavno prenašanje\n- Dobavljivo z dvema kompletoma (8 kock) gumijastih kock za lažje dvigovanje ter izboljšano stabilnost in varnost\n- Primerno za delo na terenu, saj v vozilu ne zavzame veliko prostora\n- Komplet vsebuje navodila za uporabo, vzdrževanje in varnostne napotke\n- Dvigalo je prašno barvano\n\nTehnični podatki:\n- Dvigovalna sposobnost: 3175 kg\n- (A) Spuščeno dvigalo: 89 mm\n- (B) Spuščeno dvigalo z nizko kocko: 102 mm\n- (D) Dvignjeno dvigalo z nizko kocko: 546 mm\n- (E) Dvignjeno dvigalo z visoko kocko: 572 mm\n- (F) Dvignjeno dvigalo z obema kockama: 622 mm\n- (G) SUV-adapterji: 610 mm\n- (H) SUV-adapterji (w/pin): 686 mm\n- (I) Največji razmak ramp: 1524 mm\n- (J) Najmanjši razmak ramp: 940 mm\n- (K) Širina rampe: 318 mm\n- (L) Dolžina rampe: 1797 mm\n- Teža rampe: 45 kg\n- Teža napajalne enote: 7 kg\n- Skupna teža: 127 kg\n- Glasnost: < 45 dBA\n\nTehnični podatki napajalne enote:\nMOTOR | HERTZ | KW | PHASE | AMPS\n12-Volt DC | N/A | 0,8 | N/A | 70\n110-Volt AC | 60 | 0,55 | 1 | 10–15\n808-230-Volt AC | 50/60 | 0,55 | 1 | 5–8\n240 Volt AC | 50 | 0,55 | 1 | 4–6",
      "orderNote": "Zaradi teže in dimenzij strošek ter način dostave potrdimo pred odpremo.",
      "searchTerms": "QuickJack 8000TL New prenosno hidravlično dvigalo 3175 kg omejen prostor garaža detailing",
      "images": [
        "images/products/quickjack-bl-5000slx.avif",
        "images/products/quickjack-bl-5000slx (1).avif"
      ],
      "image": "images/products/quickjack-bl-5000slx.avif",
      "requestedImage": "images/products/quickjack-bl-5000slx.avif",
      "imageAlt": "Prenosno hidravlično dvigalo QuickJack 8000TL-New"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Komplet nosilcev za predpražnike, SGCB Mat Clamp 4 Pack",
      "price": "29,97 €",
      "sku": "DZ-T012",
      "checkoutAmount": 2997,
      "brand": "SGCB",
      "badge": "Nosilci za predpražnike",
      "description": "SGCB Mat Clamp Set je komplet unikatnih nosilcev za avtomobilske tepihe. Odličen pripomoček za sušenje že očiščenih tepihov vozila ali za njihovo čiščenje. Izdelani so iz robustne ABS-plastike, odporne proti kemikalijam in udarcem. Opremljeni so z močno nerjavno vzmetjo, ki ne korodira. Odlikujeta jih enostavna pritrditev na steno in prihranek prostora. Preprečujejo, da bi se tepihi po čiščenju ponovno umazali, sušenje pa je bistveno hitrejše, kot če tepihe preprosto položimo na tla.",
      "searchTerms": "SGCB Mat Clamp Set 4 Pack komplet nosilcev predpražniki tepihi sušenje stenska montaža",
      "images": [
        "images/products/sgcb-mat-clamp-set.avif",
        "images/products/sgcb-mat-clamp-set (1).avif"
      ],
      "image": "images/products/sgcb-mat-clamp-set.avif",
      "imageAlt": "Komplet štirih nosilcev za predpražnike SGCB Mat Clamp"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Zložljiva plastična stopnica, Benson Folding Step 150kg",
      "price": "16,97 €",
      "sku": "DZ-T013",
      "checkoutAmount": 1697,
      "brand": "Benson",
      "badge": "Zložljiva stopnica",
      "description": "Benson Folding Step je zložljiva stopnica, izdelana iz robustne plastike in primerna za obremenitve do 150 kg. Lahko služi kot stolček ali za doseganje težje dostopnih mest, kot je na primer streha vozila. Po uporabi jo preprosto zložimo in pospravimo.",
      "searchTerms": "Benson Folding Step 150 kg zložljiva plastična stopnica stolček streha vozila",
      "image": "images/products/benson-folding-step-260kg.avif",
      "imageAlt": "Zložljiva plastična stopnica Benson Folding Step"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Perforirana stenska tabla za orodje, ShineMate Peg Board 900 x 450mm",
      "price": "29,97 €",
      "sku": "DZ-T014",
      "checkoutAmount": 2997,
      "brand": "ShineMate",
      "badge": "Stenska tabla",
      "description": "Kakovostna kovinska tabla je perforirana in primerna za stensko montažo. Odlična je za pregledno shranjevanje različnega polirnega materiala.",
      "searchTerms": "ShineMate Peg Board PB4509 900 x 450 mm perforirana kovinska stenska tabla orodje polirni material",
      "image": "images/products/shine-mate-peg-board-900-x-450mm.avif",
      "imageAlt": "Perforirana stenska tabla ShineMate Peg Board 900 x 450 mm"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Komplet kljukic z enojno roko za stensko tablo, ShineMate Board Single Arm set 10/1",
      "price": "8,97 €",
      "sku": "DZ-T015",
      "checkoutAmount": 897,
      "brand": "ShineMate",
      "badge": "Kljukice za tablo",
      "description": "Kljukice za obešanje materiala so primerne za uporabo v kombinaciji s stensko tablo ShineMate Peg Board PB4509. V kompletu je 10 kosov.",
      "searchTerms": "ShineMate Board Single Arm set 10/1 kljukice enojna roka Peg Board PB4509",
      "images": [
        "images/products/shine-mate-board-single-arm-set-101 (1).avif",
        "images/products/shine-mate-board-single-arm-set-101.avif"
      ],
      "image": "images/products/shine-mate-board-single-arm-set-101 (1).avif",
      "imageAlt": "Komplet desetih kljukic ShineMate Board Single Arm"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Komplet srednjih kljukic za stensko tablo, ShineMate Board Middle Hook set 10/1",
      "price": "7,97 €",
      "sku": "DZ-T016",
      "checkoutAmount": 797,
      "brand": "ShineMate",
      "badge": "Kljukice za tablo",
      "description": "Kljukice za obešanje materiala so primerne za uporabo v kombinaciji s stensko tablo ShineMate Peg Board PB4509. V kompletu je 10 kosov.",
      "searchTerms": "ShineMate Board Middle Hook set 10/1 srednje kljukice Peg Board PB4509",
      "images": [
        "images/products/shine-mate-board-middle-hook-set101.avif",
        "images/products/shine-mate-board-middle-hook-set101 (1).avif"
      ],
      "image": "images/products/shine-mate-board-middle-hook-set101.avif",
      "imageAlt": "Komplet desetih srednjih kljukic ShineMate Board Middle Hook"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Komplet kljukic z dvojno roko za stensko tablo, ShineMate Board Dual Arm set 10/1",
      "price": "9,97 €",
      "sku": "DZ-T017",
      "checkoutAmount": 997,
      "brand": "ShineMate",
      "badge": "Kljukice za tablo",
      "description": "Kljukice za obešanje materiala so primerne za uporabo v kombinaciji s stensko tablo ShineMate Peg Board PB4509. V kompletu je 10 kosov.",
      "searchTerms": "ShineMate Board Dual Arm set 10/1 kljukice dvojna roka Peg Board PB4509",
      "images": [
        "images/products/shine-mate-board-dual-arm-set-101.avif",
        "images/products/shine-mate-board-dual-arm-set-101 (1).avif"
      ],
      "image": "images/products/shine-mate-board-dual-arm-set-101.avif",
      "imageAlt": "Komplet desetih kljukic z dvojno roko ShineMate Board Dual Arm"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Komplet sponk za stensko tablo, ShineMate Board Clip Hook set 10/1",
      "price": "7,97 €",
      "sku": "DZ-T018",
      "checkoutAmount": 797,
      "brand": "ShineMate",
      "badge": "Sponke za tablo",
      "description": "Sponke za obešanje materiala so primerne za uporabo v kombinaciji s stensko tablo ShineMate Peg Board PB4509. V kompletu je 10 kosov.",
      "searchTerms": "ShineMate Board Clip Hook set 10/1 sponke kljukice Peg Board PB4509",
      "images": [
        "images/products/shine-mate-board-clip-hook-set-101 (1).avif",
        "images/products/shine-mate-board-clip-hook-set-101.avif"
      ],
      "image": "images/products/shine-mate-board-clip-hook-set-101 (1).avif",
      "imageAlt": "Komplet desetih sponk ShineMate Board Clip Hook"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Komplet kljukic za stekleničke, ShineMate Board Bottle Hook set 10/1",
      "price": "8,97 €",
      "sku": "DZ-T019",
      "checkoutAmount": 897,
      "brand": "ShineMate",
      "badge": "Kljukice za stekleničke",
      "description": "Kljukice za obešanje materiala so primerne za uporabo v kombinaciji s stensko tablo ShineMate Peg Board PB4509. V kompletu je 10 kosov.",
      "searchTerms": "ShineMate Board Bottle Hook set 10/1 kljukice stekleničke Peg Board PB4509",
      "image": "images/products/shine-mate-board-bottle-hook-set-101.avif",
      "imageAlt": "Komplet desetih kljukic za stekleničke ShineMate Board Bottle Hook"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Nosilec za sušenje predpražnikov, Maxshine Car Mat Clamp",
      "price": "18,97 €",
      "sku": "DZ-T020",
      "checkoutAmount": 1897,
      "brand": "Maxshine",
      "badge": "Nosilec za predpražnike",
      "description": "Maxshine Car Mat Clamp omogoča hitrejše in lažje čiščenje. Z obešanjem tepihov povečate okretnost in znatno izboljšate učinkovitost.\n\nPrednosti:\n- Vsestranske možnosti namestitve: objemko preprosto pritrdite na stene in druge ravne površine\n- Varnost za kakršne koli podloge: robustna tehnologija vzmetenja zadrži tudi najtežje podloge na mestu\n- Varno in trdno držalo: oblikovano plastično držalo zagotavlja močan oprijem, ne da bi poškodovalo podlogo\n- Trajna konstrukcija: trpežna konstrukcija iz nerjavnega jekla ne rjavi in zagotavlja dolgo življenjsko dobo\n\nČiščenje tepihov na star, konvencionalen način je lahko naporno in dolgotrajno. Maxshine inovativna objemka za avtomobilske tepihe je zasnovana tako, da poenostavi in izboljša celoten postopek čiščenja. Omogoča, da tepihe obesite, zaradi česar je čiščenje hitrejše, lažje in manj fizično zahtevno. Vsestransko jo lahko pritrdite na stene in ravne površine. Napredna tehnologija vzmetenja in oprijem iz oblikovane plastike zagotavljata varen oprijem brez nevarnosti poškodb. Objemka je izdelana iz odpornega nerjavnega jekla, ki ne rjavi, zato je trajna.",
      "searchTerms": "Maxshine Car Mat Clamp nosilec objemka predpražniki tepihi sušenje čiščenje stenska montaža",
      "images": [
        "images/products/maxshine-car-mat-clamp.avif",
        "images/products/maxshine-car-mat-clamp (1).avif"
      ],
      "image": "images/products/maxshine-car-mat-clamp.avif",
      "imageAlt": "Nosilec za sušenje predpražnikov Maxshine Car Mat Clamp"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Stenski nosilec za 3 polirne stroje, Poka Premium Machine Holder Tripple",
      "price": "99,97 €",
      "sku": "DZ-T021",
      "checkoutAmount": 9997,
      "brand": "Poka Premium",
      "badge": "Nosilec za polirne stroje",
      "description": "Kakovosten stenski nosilec za tri polirne stroje je izdelan iz 1,5 mm debele pločevine in prašno barvan.",
      "searchTerms": "Poka Premium Machine Holder Tripple Triple stenski nosilec 3 polirni stroji pločevina",
      "images": [
        "images/products/poka-premium-machine-holder-tripple.avif",
        "images/products/poka-premium-machine-holder-tripple (1).avif",
        "images/products/poka-premium-machine-holder-tripple (2).avif"
      ],
      "image": "images/products/poka-premium-machine-holder-tripple.avif",
      "imageAlt": "Stenski nosilec Poka Premium za tri polirne stroje"
    },
    {
      "category": "orodja",
      "categoryLabel": "Orodja",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": false,
      "theme": "linear-gradient(135deg, #f59e0b, #111827)",
      "name": "Hexagon LED razsvetljava 6500K 220V 243 × 166 cm",
      "price": "132,89 €",
      "sku": "DZ-T022",
      "checkoutAmount": 13289,
      "badge": "LED razsvetljava",
      "description": "EPHCL07 modularna LED svetilka v obliki petih šesterokotnikov z močjo 192 W in hladno belo svetlobo 6500 K je zasnovana za profesionalne prostore, kjer ima osvetlitev funkcionalno in predstavitveno vlogo. Prepoznavna šesterokotna zasnova ustvarja učinek satovja ter prostoru daje tehničen, urejen in prestižen videz.\n\nModularni sistem razsvetljave:\nSistem medsebojno povezanih LED panelov omogoča postavitev razsvetljave po priloženi montažni shemi ali izdelavo lastne kompozicije, prilagojene prostoru. Zasnovan je za izrazit videz, močno osvetlitev delovne površine in povezano svetlobno celoto v garaži, delavnici, detailing studiu, razstavnem salonu ali predstavitvenem prostoru.\n\nEnakomerna svetloba brez utripanja olajša pregled laka, stekla, karoserije in podrobnosti notranjosti vozila. Razsvetljava je primerna tudi za snemanje videoposnetkov in fotografiranje vozil s telefonom ali fotoaparatom. Lahka konstrukcija poenostavi namestitev in omogoča atraktivno postavitev brez prekomerne obremenitve montažne površine.\n\nTehnične specifikacije:\n- Svetlobni izkoristek: 110 lm/W\n- Indeks barvne reprodukcije: CRI ≥ 80\n- Delovna napetost: 220 V\n- Frekvenca: 50 Hz\n- Barva svetlobe: 6500 K (hladno bela)\n- Stopnja zaščite: IP42\n- Skupne dimenzije konstrukcije: 243 × 166 cm\n- Širina LED panelov: 21 mm\n- Višina LED panelov: 36 mm\n- Barva senčila: mlečna\n- Moč: 192 W\n- Svetlobni tok: 21.120 lm\n- Dolžina napajalnega kabla: 40 cm\n- Možnost individualne postavitve: da\n\nVsebina kompleta:\n- 24 × šesterokotni LED panel\n- 21 × montažni konektor\n- 1 × napajalni kabel dolžine 40 cm brez vtiča\n- 25 × kabelska vezica\n- 1 × navodila za namestitev\n\nKomplet vsebuje 21 konektorjev: 11 ravnih konektorjev 120°, 9 konektorjev V in 1 konektor T.",
      "searchTerms": "EPHCL07 Hexagon LED razsvetljava svetilka 6500K 220V 192W 21120 lm 243 x 166 cm garaža delavnica detailing studio satovje",
      "images": [
        "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm (5).jpg",
        "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm (3).jpg",
        "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm (4).jpg",
        "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm (2).jpg",
        "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm (1).jpg",
        "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm.jpg"
      ],
      "image": "images/products/ephcl07-hexagon-led-lighting-6500k-220v-243-x-166-cm (5).jpg",
      "imageAlt": "Modularna Hexagon LED razsvetljava EPHCL07 s petimi šesterokotniki"
    },
    {
      "name": "MOTORNO OLJE MERCEDES 5W-30 MB229.52 5L",
      "category": "vse-za-servis-vozila",
      "categoryLabel": "Vse za servis vozila",
      "description": "Motorno olje Mercedes 5W-30 5L Original MB 229.52 je vrhunsko popolnoma sintetično olje, razvito posebej za sodobne motorje Mercedes-Benz. Temelji na specifikaciji MB 229.52, ki je najnovejši standard za motorje z nizkimi emisijami in visoko učinkovitostjo. To originalno olje nudi zanesljivo zaščito, zmanjšuje trenje in zagotavlja čistejše delovanje motorja v vseh voznih razmerah.\n\nNapredna viskoznost 5W-30:\nViskoznost 5W-30 omogoča hitro kroženje olja ob hladnem zagonu in stabilen oljni film pri visokih temperaturah. Motor je zaščiten od prvega zagona, kar zmanjšuje obrabo in povečuje življenjsko dobo notranjih komponent. Pri delovni temperaturi olje ohranja stabilnost in preprečuje prekomerno trenje tudi pri visokih obremenitvah.\n\nLow-SAPS tehnologija:\nOlje uporablja Low-SAPS tehnologijo (nizka vsebnost pepela, žvepla in fosforja). Ta lastnost je bistvena za zaščito DPF filtrov in naprednih katalizatorjev. Zmanjšuje nastanek oblog, ohranja čistočo izpušnega sistema in podaljšuje življenjsko dobo sistemov za naknadno obdelavo izpušnih plinov. Formula pripomore tudi k manjši porabi goriva in varčnejši vožnji.\n\nPrimerno za LongLife intervale:\nMotorno olje Mercedes MB 229.52 je razvito za vozila z LongLife servisnimi intervali, ki jih določa proizvajalec vozila. Omogoča daljše intervale med menjavami, vendar vedno skladno z navodili. Lastniku zagotavlja večje udobje, nižje stroške vzdrževanja in maksimalno zaščito motorja.\n\nZa katera vozila je primerno:\nTo olje je idealno za najnovejše modele Mercedes-Benz z motorji Euro 6. Primerno je za bencinske in dizelske motorje z direktnim vbrizgavanjem, turbopolnilniki in sistemi za nadzor emisij. Posebej je priporočljivo za motorje, kjer proizvajalec predpisuje specifikacijo MB 229.52, saj zagotavlja optimalno delovanje, manj trenja in nižjo porabo goriva.\n\nOriginalna embalaža in praktičnost:\nOlje je pakirano v originalni 5-litrski plastenki, ki je primerna za redno menjavo olja ali kot zaloga za dolivanje. Originalna embalaža zagotavlja, da dobite preverjen in neponarejen izdelek, kar je pomembno za ohranitev garancije in optimalno delovanje motorja.\n\nČe iščete preverjeno in kakovostno motorno olje za svoj avtomobil Mercedes-Benz, je MB 229.52 5W-30 prava izbira.\n\nKljučne specifikacije:\n- Viskoznost: 5W-30\n- Standard: MB 229.52, ACEA C3\n- Low-SAPS formula za motorje z DPF in katalizatorji\n- Embalaža: 5 l originalna plastenka\n\nRazvrstitev nevarnosti po zakonu o kemikalijah:\nH302 Zdravju škodljivo pri zaužitju.\nH317 Lahko povzroči alergijski odziv kože.",
      "price": "76,44 €",
      "regularPrice": "83,49 €",
      "badge": "Motorno olje",
      "sku": "DZ-OP02",
      "brand": "Mercedes-Benz",
      "compatibility": "Mercedes-Benz bencinski in dizelski motorji, za katere je predpisana specifikacija MB 229.52",
      "orderNote": "Pred uporabo preverite zahtevano specifikacijo motornega olja v navodilih proizvajalca vozila.",
      "checkoutAmount": 7644,
      "searchTerms": "Mercedes-Benz original motorno olje 5W-30 5L MB 229.52 ACEA C3 Low-SAPS DPF LongLife Euro 6",
      "image": "images/products/MOTORNO-OLJE-MERCEDES-5W-30-5L-MB229.52-2-1-2.jpg",
      "imageAlt": "Originalno motorno olje Mercedes-Benz 5W-30 MB 229.52 v 5-litrski embalaži",
      "theme": "linear-gradient(135deg, #111827, #94a3b8)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "OLJE ZA AVTOMATIK HALDEX VOLVO 31367940 original",
      "category": "vse-za-servis-vozila",
      "categoryLabel": "Vse za servis vozila",
      "description": "Motorno olje Volvo je namensko razvito za sklopke Haldex, ki se uporabljajo pri Volvo vozilih s štirikolesnim pogonom (AWD/4×4). Gre za tovarniško predpisano mazivo, ki zagotavlja pravilno delovanje sklopke, dolgoročno zanesljivost in preprečuje obrabo mehanskih komponent.\n\nZdružljivost z Volvo vozili:\nTo olje je primerno za različne generacije Haldex pogonskih sistemov, ki jih najdemo v modelih:\n- Volvo XC60\n- Volvo XC70\n- Volvo XC90\n- Volvo V60 AWD\n- Volvo V70 AWD\n- Volvo S60 AWD\n- Volvo S80 AWD\n- in drugih modelih 4×4\n\nUporaba neoriginalnega olja lahko povzroči motnje pri prenosu moči, vibracije, zamike pri vklopu zadnje osi ali trajne poškodbe sklopke.\n\nZakaj uporabiti originalno olje Haldex?:\nOriginal Volvo olje 31367940 zagotavlja:\n- pravilno delovanje štirikolesnega pogona\n- zaščito pred pregrevanjem sklopke\n- optimalno mazanje lamel\n- tišje in bolj uglajeno delovanje\n- daljšo življenjsko dobo menjalnega sklopa\n\nPrimerno je tudi za redno servisiranje pogonskega sistema. Menjava se priporoča na 60.000–80.000 km, odvisno od načina vožnje.\n\nTehnične značilnosti:\nOlje je zasnovano posebej za:\n- Haldex sklopke (4. generacije in izbrane 5. generacije)\n- avtomatski prenos moči na zadnjo os\n- optimalno viskoznost pri visokih temperaturah\n- preprečevanje trenja in obrabe\n- pravilno delovanje senzorjev in črpalk\n\nKer je formulacija izdelana namensko, ga ni priporočljivo mešati z univerzalnimi nadomestki.\n\nPakiranje 1 liter:\nProstornina 1 L zadostuje za standardni servis Haldex pogona pri večini vozil Volvo. Ker je potrebna natančna količina pri menjavi, je izdelek idealen tako za pooblaščene servise kot za zahtevnejše uporabnike.\n\nBrezhibno delovanje AWD sistema:\nRedna menjava Haldex olja:\n- ohranja oprijem in trakcijo\n- preprečuje zdrse pri speljevanju\n- zmanjša porabo sklopke\n- podaljša življenjsko dobo črpalke\n- izboljša varnost na mokrih in zasneženih cestah\n\nZaključek:\nVolvo original olje 31367940 za Haldex pogonske sisteme je prava izbira za vse, ki želijo ohraniti brezhibno delovanje svojega 4×4 vozila. Zagotavlja natančno mazanje, prilagojeno delovanju sklopke, in s tem podaljšuje življenjsko dobo vseh povezanih komponent.\n\nRazvrstitev nevarnosti po zakonu o kemikalijah:\nH302 Zdravju škodljivo pri zaužitju.\nH317 Lahko povzroči alergijski odziv kože.",
      "price": "57,68 €",
      "badge": "Originalno Haldex olje",
      "sku": "DZ-OP03",
      "brand": "Volvo",
      "partNumber": "31367940",
      "compatibility": "Volvo AWD/4×4 s sklopko Haldex 4. generacije in izbranimi sistemi 5. generacije",
      "orderNote": "Pred uporabo preverite ustreznost olja in zahtevano količino v navodilih proizvajalca vozila.",
      "checkoutAmount": 5768,
      "searchTerms": "Volvo original Haldex olje 31367940 avtomatik AWD 4x4 XC60 XC70 XC90 V60 V70 S60 S80 1L",
      "image": "images/products/OLJE-ZA-AVTOMATIK-HALDEX-VOLVO-31367940-original-3.jpg",
      "imageAlt": "Originalno olje Volvo 31367940 za avtomatsko sklopko Haldex v 1-litrski embalaži",
      "theme": "linear-gradient(135deg, #1e3a5f, #94a3b8)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 5,90 €; nad 60 € brezplačna poštnina",
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "PREMIUM AVTORADIO 7\" GPS USB 4 GB EPCR12",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Nova premium multimedijska postaja EPCR12 s 7-palčnim zaslonom na dotik in ločljivostjo HD 1280 × 720 px. Operacijski sistem Android 13, 32 GB notranjega pomnilnika, 4 GB delovnega pomnilnika ter štirijedrni procesor Allwinner T3L s frekvenco 1,6 GHz zagotavljajo tekoče delovanje sistema in vseh funkcij.\n\nAndroid sistem:\nAndroid 13 omogoča brskanje po spletu, uporabo številnih aplikacij iz trgovine Google Play ter dostop do družbenih omrežij.\n\nDeljeni zaslon:\nTehnologija PIP omogoča sočasno uporabo dveh aplikacij v načinu deljenega zaslona. Tako lahko na istem zaslonu poslušate glasbo prek YouTuba ali Spotifyja in hkrati spremljate pot v Google Zemljevidih.\n\nPovečana funkcionalnost:\nDva vgrajena priključka USB omogočata sočasno polnjenje telefona in uporabo podatkovnega nosilca, na primer pomnilniškega ključka ali kartice. Radio ima tudi dva izhoda RCA 2.1 in izhod za nizkotonec.\n\nGPS navigacija in Beidou:\nRadio podpira satelitska navigacijska sistema GPS in Beidou ter uporabo številnih navigacijskih aplikacij.\n\nModul Wi-Fi, 4G in funkcija Dongle:\nPrek modula Wi-Fi lahko napravo povežete z brezžičnim omrežjem. Vgrajena funkcija Dongle omogoča brezžični prenos slike iz mobilne naprave neposredno na zaslon. Mobilni internet 4G je na voljo prek dodatnega zunanjega vmesnika; vgrajenega modula 4G ni.\n\nDiagnostični vmesnik OBDII:\nVgrajeni diagnostični vmesnik OBDII omogoča branje in brisanje napak ter spremljanje parametrov delovanja motorja v živo ob uporabi združljive dodatne opreme.\n\nRadijski sprejemnik:\nVgrajeni sprejemnik SI4745 podpira FM v frekvenčnem območju od 64 do 108 MHz in AM od 520 do 1710 kHz ter brez težav sprejema signale RDS/RBDS. Modul Bluetooth 4.0 omogoča poslušanje glasbe in uporabo prostoročnega telefoniranja.\n\nTehnični podatki:\n- Stanje: nov izdelek\n- Delovna napetost: 9–16 V\n- Delovna temperatura: od −40 do +50 °C\n- Barva: črna (št. 52)\n- Priključek: ISO\n- Procesor: štirijedrni Allwinner T3L Cortex A7, 1,6 GHz\n- Grafični procesor: Mali-400MP2\n- Zaslon: 7-palčni na dotik\n- Ločljivost zaslona: HD 1280 × 720 px\n- Operacijski sistem: Android 13 (API 29)\n- Notranji pomnilnik: 32 GB\n- Delovni pomnilnik RAM: 4 GB\n- Pomnilniške kartice: podprte\n- Bluetooth: 4.0\n- Mikrofon: ni vgrajen\n- Odpornost proti udarcem: da\n- Navigacija: GPS in Beidou\n- Internet: Wi-Fi in podpora za zunanji 4G Dongle\n- Vgrajeno frekvenčno območje 4G: ne\n- Radijski sprejemnik: SI4745 FM/AM/RDS/RBDS\n- Sprejem signalov RDS: da\n- Izenačevalnik: 13-pasovni\n- Avdio izhodi: 2 × RCA in 1 × izhod za nizkotonec, 2.1-kanalni izhod\n- Ojačevalnik: YD7388\n- Vhodi: USB in AUX\n- Izhodi USB: 2 × USB\n- Izhod A/V: da\n- Deljeni zaslon: da (PIP)\n- Podpora za kamero AHD: da; kamera ni priložena\n- Android Auto in CarPlay: ne\n- DSP: ne\n- Podprta dodatna oprema: USB DVR, TPMS in OBD\n- Zahtevnost namestitve: preprosta\n- Pakiranje: škatla",
      "price": "175,94 €",
      "badge": "Premium avtoradio",
      "sku": "DZ-N010",
      "brand": "EPCR12",
      "checkoutAmount": 17594,
      "searchTerms": "premium avtoradio radio 7 palcev GPS USB 4 GB RAM 32 GB Android 13 EPCR12 Bluetooth WiFi Beidou OBDII PIP",
      "images": [
        "images/products/epcr12-premium-car-radio-7-gps-usb-2gb.jpg",
        "images/products/epcr12-premium-car-radio-7-gps-usb-2gb (1).jpg",
        "images/products/epcr12-premium-car-radio-7-gps-usb-2gb (2).jpg",
        "images/products/epcr12-premium-car-radio-7-gps-usb-2gb (3).jpg",
        "images/products/epcr12-premium-car-radio-7-gps-usb-2gb (4).jpg"
      ],
      "image": "images/products/epcr12-premium-car-radio-7-gps-usb-2gb.jpg",
      "imageAlt": "Premium avtoradio EPCR12 s 7-palčnim zaslonom, GPS, USB in 4 GB RAM",
      "theme": "linear-gradient(135deg, #111827, #2563eb)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Senzor tlaka klimatske naprave",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "Senzor tlaka klimatske naprave je ključni sestavni del klimatskega sistema vozila, saj nadzoruje tlak hladilnega sredstva. S tem omogoča optimalno delovanje kompresorja, učinkovito hlajenje in prijetno temperaturo v potniški kabini. Ustrezen nadzor tlaka pomaga preprečevati poškodbe sistema.\n\nSenzor klimatske naprave EinParts Automotive je kakovosten izdelek, zasnovan za natančno in zanesljivo delovanje klimatskega sistema.\n\nTehnični podatki:\n- Stanje: nov izdelek\n- Delovna napetost: 12 V\n- Število priključkov: 3\n- Vrsta senzorja: senzor absolutnega tlaka\n- Funkcija: nadzor tlaka hladilnega sredstva\n\nNamenjeno za:\n- AUDI A2 (8Z0)\n- AUDI A4 B6 (8E2)\n- AUDI A4 B6 Avant (8E5)\n- AUDI A4 B7 (8EC)\n- AUDI A4 B7 Avant (8ED)\n- AUDI A6 C5 (4B2)\n- AUDI A6 C5 Avant (4B5)\n- AUDI A8 D3 (4E2, 4E8)\n- SEAT EXEO (3R2)\n- SEAT EXEO ST (3R5)\n- VW PASSAT B5.5 (3B3)\n- VW PASSAT B5.5 Variant (3B6)\n\nOE številke:\n- AUDI: 3R0 959 126, 8E0 959 126, 8E0 959 126A, 8E0 959 126B, 8E0 959 126C, 8Z0 959 126\n- SEAT: 3R0 959 126, 8E0 959 126, 8E0 959 126A, 8E0 959 126B, 8E0 959 126C, 8Z0 959 126\n- VAG: 3R0 959 126, 8E0 959 126, 8E0 959 126A, 8E0 959 126B, 8E0 959 126C, 8Z0 959 126\n- VW: 3R0 959 126, 8E0 959 126, 8E0 959 126A, 8E0 959 126B, 8E0 959 126C, 8Z0 959 126\n\nNadomestne številke:\n- BEHR HELLA SERVICE: 6ZL 351 028-401\n- CTR: 1205170\n- DELPHI: AK10031, TSP0435064\n- DENSO: DPS02003, DPS32002\n- ECOCLIM: 264A45\n- ERA: 330976\n- FISPA: 5.2089, 69154\n- FRIGAIR: 29.31000\n- HELLA: 6ZL 351 028-401\n- INTERMOTOR: F4-36518, F4-AC7011\n- JP GROUP: 1127500200\n- KLITECH: DS1205170\n- KRIOS: 5.2089, 69154\n- KUHLER SCHNEIDER: 8300661\n- MAXGEAR: AC156489\n- NRF: 38954\n- NTY: EAC-AU-001\n- OSSCA: 17227\n- SIDAT: 5.2089, 69154\n- THERMOTEC: KTT130000, KTT130044\n- TOPRAN: 638502\n- TRUCKTEC AUTOMOTIVE: 07.42.065\n- VEMO: V10-73-0002, V10-73-0238\n- WE PARTS: K52089\n- ZZVF: ZV1K0123E",
      "price": "26,99 €",
      "badge": "Senzor klimatske naprave",
      "sku": "DZ-N011",
      "brand": "EinParts Automotive",
      "partNumber": "EPS3126",
      "compatibility": "Audi A2, A4 B6/B7, A6 C5 in A8 D3; SEAT Exeo; VW Passat B5.5",
      "checkoutAmount": 2699,
      "searchTerms": "senzor tlaka klimatske naprave klima hladilno sredstvo EPS3126 Audi Seat VW VAG 3R0959126 8E0959126 8Z0959126",
      "images": [
        "images/products/eps3126-a-c-sensor.jpg",
        "images/products/eps3126-a-c-sensor (1).jpg",
        "images/products/eps3126-a-c-sensor (2).jpg",
        "images/products/eps3126-a-c-sensor (3).jpg",
        "images/products/eps3126-a-c-sensor (4).jpg"
      ],
      "image": "images/products/eps3126-a-c-sensor.jpg",
      "imageAlt": "Senzor tlaka klimatske naprave EinParts Automotive EPS3126 s tremi priključki",
      "theme": "linear-gradient(135deg, #111827, #0ea5e9)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 10,00 €",
      "shippingAmount": 1000,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    },
    {
      "name": "Cev zraka OE 1K0145828T",
      "category": "novi-avto-deli",
      "categoryLabel": "Novi avto deli",
      "description": "OE 1K0145828T",
      "price": "26,99 €",
      "badge": "Cev zraka",
      "sku": "DZ-N012",
      "partNumber": "1K0145828T",
      "checkoutAmount": 2699,
      "searchTerms": "cev zraka OE 1K0145828T avto del",
      "image": "images/products/81702.jpg",
      "imageAlt": "Cev zraka OE 1K0145828T",
      "theme": "linear-gradient(135deg, #1f2937, #64748b)",
      "availability": "Na zalogi",
      "delivery": "Po potrditvi dobavitelja",
      "shippingNote": "Poštnina 7,95 €",
      "shippingAmount": 795,
      "checkoutEnabled": true,
      "cartEnabled": true,
      "featured": true
    }
  ]
};

const CHECKOUT_MAX_ITEMS = 20;
const DEFAULT_MAX_QUANTITY = 10;
const PRODUCTION_ORIGIN = 'https://dzautotrade.si';
const ALLOWED_CHECKOUT_ORIGINS = new Set([PRODUCTION_ORIGIN, 'https://www.dzautotrade.si', 'http://localhost:8787', 'http://localhost:8000', 'http://127.0.0.1:8787', 'http://127.0.0.1:8000']);

// Server-side Stripe checkout catalog. Prices here MUST match products.js checkoutAmount/displayed prices.
// The browser may only send SKU + quantity; product names, prices, currency and totals are resolved here.
const SERVICE_CHECKOUT_PRODUCTS = [
  { sku: 'SERVICE-NOTRANJE-CISCENJE', name: 'Notranje čiščenje vozila', priceCents: 3500, currency: 'eur', active: true, maxQuantity: 1, metadata: { type: 'service' } },
  { sku: 'SERVICE-ZUNANJE-CISCENJE', name: 'Zunanje čiščenje po paketih', priceCents: 2500, currency: 'eur', active: true, maxQuantity: 1, metadata: { type: 'service' } },
  { sku: 'SERVICE-GLOBINSKO-CISCENJE', name: 'Globinsko čiščenje vozila', priceCents: 6000, currency: 'eur', active: true, maxQuantity: 1, metadata: { type: 'service' } },
  { sku: 'SERVICE-PRIPRAVA-PRODAJA', name: 'Priprava vozila na prodajo', priceCents: 14900, currency: 'eur', active: true, maxQuantity: 1, metadata: { type: 'service' } },
  { sku: 'SERVICE-PRODAJNO-SVETOVANJE', name: 'Prodajno svetovanje za vozilo', priceCents: 1900, currency: 'eur', active: true, maxQuantity: 1, metadata: { type: 'service' } },
];

const buildCheckoutCatalog = (catalogProducts = DEFAULT_PRODUCTS.products) => {
  const products = catalogProducts
    .filter((product) => Number(product.checkoutAmount || 0) >= 50)
    .map((product) => ({
      sku: String(product.sku || '').trim().toUpperCase(),
      name: String(product.name || '').trim(),
      priceCents: Math.round(Number(product.checkoutAmount || 0)),
      currency: 'eur',
      active: product.checkoutEnabled !== false && product.stockStatus !== 'out_of_stock',
      maxQuantity: DEFAULT_MAX_QUANTITY,
      image: String(product.image || '').trim(),
      shippingCents: product.shippingAmount === '' || product.shippingAmount == null
        ? null
        : Math.max(0, Math.round(Number(product.shippingAmount) || 0)),
      metadata: { type: 'product', category: String(product.category || ''), brand: String(product.brand || '') },
    }));
  return new Map([...products, ...SERVICE_CHECKOUT_PRODUCTS].map((item) => [item.sku, item]));
};
const CHECKOUT_CATALOG = buildCheckoutCatalog();
const CHECKOUT_RATE_LIMIT = new Map();
const isRateLimited = (request) => {
  const key = request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For') || 'unknown';
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 20;
  const current = CHECKOUT_RATE_LIMIT.get(key) || { count: 0, resetAt: now + windowMs };
  if (current.resetAt < now) { current.count = 0; current.resetAt = now + windowMs; }
  current.count += 1;
  CHECKOUT_RATE_LIMIT.set(key, current);
  return current.count > maxRequests;
};

const checkoutCorsHeaders = (request) => {
  const origin = request.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_CHECKOUT_ORIGINS.has(origin) ? origin : PRODUCTION_ORIGIN,
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Cache-Control': 'no-store',
  };
};
const checkoutJson = (request, data, init = {}) => Response.json(data, { ...init, headers: { ...checkoutCorsHeaders(request), ...(init.headers || {}) } });

// Keep the documented names canonical, but also accept the names used by older
// Dashboard setups. Cloudflare asks for a variable name when a KV namespace or
// secret is attached; the resource can therefore be present while checkout
// still sees `undefined` when that name differs from the one in the source.
const runtimeBindings = (env = {}) => ({
  productsKv: env.PRODUCTS || env.PRODUCTS_KV || env.DZ_PRODUCTS_KV || env.DZ_AUTO_TRADE_PRODUCTS_KV || env.KV,
  stripeSecretKey: String(env.STRIPE_SECRET_KEY || env.STRIPE_API_KEY || env.STRIPE_LIVE_SECRET_KEY || '').trim(),
  stripeWebhookSecret: String(env.STRIPE_WEBHOOK_SECRET || env.STRIPE_ENDPOINT_SECRET || env.STRIPE_WEBHOOK_SIGNING_SECRET || env.STRIPE_HOOK_SECRET || '').trim(),
});

const stripeKeyMode = (key = '') => key.startsWith('sk_live_') || key.startsWith('rk_live_')
  ? 'live'
  : key.startsWith('sk_test_') || key.startsWith('rk_test_') ? 'test' : 'unknown';

const checkoutConfiguration = (env) => {
  const bindings = runtimeBindings(env);
  return {
    // Stripe Checkout requires a secret sk_/rk_ key; a publishable pk_ key is
    // commonly pasted here by mistake and must not be reported as ready.
    stripeSecretKey: Boolean(bindings.stripeSecretKey) && stripeKeyMode(bindings.stripeSecretKey) !== 'unknown',
    stripeKeyMode: stripeKeyMode(bindings.stripeSecretKey),
    stripeWebhookSecret: Boolean(bindings.stripeWebhookSecret),
    productsKv: Boolean(bindings.productsKv),
  };
};

const getCheckoutReadiness = (env) => {
  const configuration = checkoutConfiguration(env);
  const missing = ['stripeSecretKey', 'stripeWebhookSecret', 'productsKv'].filter((name) => !configuration[name]);
  return { ready: missing.length === 0, configuration, missing };
};

// PRODUCTS is the production Pages binding. Requiring it guarantees that the
// price used for Checkout comes from the server-side catalog, never the cart.
const CHECKOUT_REQUIRED_CONFIGURATION = new Set(['stripeSecretKey', 'productsKv']);
const getCheckoutSessionReadiness = (env) => {
  const readiness = getCheckoutReadiness(env);
  const missing = readiness.missing.filter((name) => CHECKOUT_REQUIRED_CONFIGURATION.has(name));
  const publicNames = { stripeSecretKey: 'STRIPE_SECRET_KEY', productsKv: 'PRODUCTS' };
  return { ready: missing.length === 0, configuration: readiness.configuration, missing: missing.map((name) => publicNames[name]) };
};

const bytesToHex = (buffer) => [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
const timingSafeEqual = (a = '', b = '') => {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let index = 0; index < a.length; index += 1) mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return mismatch === 0;
};

const verifyStripeSignature = async (payload, signatureHeader, secret) => {
  if (!signatureHeader || !secret) return false;
  const parts = Object.fromEntries(signatureHeader.split(',').map((part) => {
    const [key, value] = part.split('=');
    return [key, value];
  }));
  const timestamp = parts.t;
  const expected = parts.v1;
  if (!timestamp || !expected) return false;
  if (!Number.isFinite(Number(timestamp)) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const signedPayload = `${timestamp}.${payload}`;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = bytesToHex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signedPayload)));
  return timingSafeEqual(signature, expected);
};

const createOrderId = () => `dz-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;

const getStripeProductImageUrl = (image = '') => {
  const value = String(image).trim();
  if (!value || value.startsWith('data:')) return '';
  try {
    const url = new URL(value, `${PRODUCTION_ORIGIN}/`);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
};

const removeStripeProductImages = (params) => {
  for (const key of [...params.keys()]) {
    if (/^line_items\[\d+\]\[price_data\]\[product_data\]\[images\]/.test(key)) params.delete(key);
  }
};

const saveOrder = async (env, order) => {
  const { productsKv } = runtimeBindings(env);
  if (!productsKv) throw new Error('PRODUCTS_KV binding is required for orders.');
  const savedAt = new Date().toISOString();
  await productsKv.put(`${ORDERS_PREFIX}${order.id}`, JSON.stringify({ ...order, updatedAt: savedAt }, null, 2));
};

// A missing or temporarily unavailable KV namespace must not prevent Stripe
// from accepting a payment. The webhook can still be used for reconciliation,
// while failures remain visible in Worker logs for follow-up.
const saveOrderWithoutBlockingCheckout = async (env, order) => {
  if (!runtimeBindings(env).productsKv) return false;
  try {
    await saveOrder(env, order);
    return true;
  } catch (error) {
    console.error('Could not persist checkout order in KV.', { orderId: order.id, message: error?.message || String(error) });
    return false;
  }
};

const readOrder = async (env, id) => runtimeBindings(env).productsKv.get(`${ORDERS_PREFIX}${id}`, 'json');

const listOrders = async (env, limit = 50) => {
  const { productsKv } = runtimeBindings(env);
  const list = await productsKv.list({ prefix: ORDERS_PREFIX, limit });
  const orders = await Promise.all(list.keys.map((key) => productsKv.get(key.name, 'json')));
  return orders.filter(Boolean).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
};

const DEFAULT_CATEGORIES = [
  { id: 'vse-za-servis-vozila', label: 'Vse za servis vozila', description: 'Motorna olja in potrošni material za redno vzdrževanje' },
  { id: 'novi-avto-deli', label: 'Novi avto deli', description: 'Novi deli za servis in popravila vozil' },
  { id: 'rabljeni-avto-deli', label: 'Rabljeni avto deli', description: 'Preverjeni rabljeni deli za vozila' },
  { id: 'cistila', label: 'Čistila', description: 'Izdelki za nego notranjosti in zunanjosti' },
  { id: 'tehnicni-spreji', label: 'Tehnični spreji', description: 'Maziva, zaščita in servisna sredstva' },
  { id: 'poliranje-in-zascita', label: 'Poliranje in zaščita', description: 'Izdelki za poliranje in zaščito površin' },
  { id: 'orodja', label: 'Orodja', description: 'Ročno orodje, diagnostika in delavnica' },
];

const categoryLabels = Object.fromEntries(DEFAULT_CATEGORIES.map((category) => [category.id, category.label]));

const slugify = (value = '') =>
  String(value).toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const normalizeCategory = (category = {}) => {
  const label = String(category.label || '').trim();
  return {
    id: slugify(category.id || label),
    label,
    description: String(category.description || '').trim(),
  };
};

const productImageOverrides = {
  'DZ-CP01': 'images/products/iron-x-univerzalno-cistilno-sredstvo.jpg',
  'DZ-CP03': 'images/products/bilberry-wheel-cleaner-5l.avif',
  'DZ-T01': 'images/products/sesalnik-flex-vc-21-m-c.avif',
  'DZ-CP030': 'images/products/onewax-lucidity-glass-cleaner-750ml.avif',
  'DZ-CP016': 'images/products/k2-roton-pro-1000ml.avif',
  'DZ-CP015': 'images/products/shiny-garage-d-tox-500ml.avif',
  'DZ-CP07': 'images/products/wekem-profi-razprsilec-za-topila-.avif',
};


const createProductPlaceholder = (product = {}) => {
  const label = String(product.name || product.categoryLabel || 'DZ').trim();
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'DZ';
  const badge = String(product.badge || product.categoryLabel || 'Izdelek').trim();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e50914"/><stop offset="1" stop-color="#0b1019"/></linearGradient></defs><rect width="260" height="260" rx="36" fill="url(#bg)"/><circle cx="196" cy="58" r="42" fill="rgba(255,255,255,.14)"/><circle cx="64" cy="206" r="52" fill="rgba(255,255,255,.10)"/><rect x="48" y="70" width="164" height="112" rx="24" fill="rgba(255,255,255,.92)"/><text x="130" y="136" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="46" font-weight="900" fill="#0b1019">${initials}</text><text x="130" y="210" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="800" fill="#ffffff">${badge.slice(0, 28)}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const json = (data, init = {}) =>
  Response.json(data, {
    ...init,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      ...(init.headers || {}),
    },
  });

const normalizeProduct = (product, categories = DEFAULT_CATEGORIES) => {
  const allowedCategories = new Set(categories.map((category) => category.id));
  const labels = Object.fromEntries(categories.map((category) => [category.id, category.label]));
  const category = allowedCategories.has(product.category) ? product.category : categories[0]?.id || 'avto-deli';
  const sku = String(product.sku || '').trim().toUpperCase();
  const image = String(product.image || '').trim();
  const imageOverride = productImageOverrides[sku];
  const checkoutAmount = Math.max(0, Math.round(Number(product.checkoutAmount || 0)));
  const shippingAmount = product.shippingAmount === '' || product.shippingAmount == null
    ? null
    : Math.max(0, Math.round(Number(product.shippingAmount) || 0));
  const legacyAvailability = String(product.availability || '').toLowerCase();
  const stockStatus = product.stockStatus === 'out_of_stock'
    ? 'out_of_stock'
    : legacyAvailability.includes('ni na zalogi') || legacyAvailability.includes('ni dobavljivo')
      ? 'out_of_stock'
      : 'supplier';
  const stockCopy = {
    supplier: { availability: 'Na zalogi', delivery: 'Po potrditvi dobavitelja' },
    out_of_stock: { availability: 'Ni na zalogi', delivery: 'Dobavni rok trenutno ni znan' },
  }[stockStatus];

  return {
    name: String(product.name || '').trim(),
    category,
    categoryLabel: labels[category] || categoryLabels[category] || category,
    description: String(product.description || '').trim(),
    price: String(product.price || 'Po povpraševanju').trim(),
    badge: String(product.badge || 'Novo').trim(),
    sku,
    stockStatus,
    availability: stockCopy.availability,
    delivery: String(product.delivery || stockCopy.delivery).trim(),
    brand: String(product.brand || '').trim(),
    compatibility: String(product.compatibility || '').trim(),
    orderNote: String(product.orderNote || '').trim(),
    regularPrice: String(product.regularPrice || '').trim(),
    supplierPrice: String(product.supplierPrice || '').trim(),
    shippingNote: String(product.shippingNote || '').trim(),
    shippingAmount,
    purchaseUrl: String(product.purchaseUrl || '').trim(),
    checkoutEnabled: checkoutAmount >= 50 && product.checkoutEnabled !== false,
    checkoutAmount,
    cartEnabled: checkoutAmount >= 50 && product.cartEnabled !== false,
    featured: Boolean(product.featured),
    searchTerms: String(product.searchTerms || '').trim(),
    image: imageOverride && (!image || image.startsWith('data:image/svg+xml')) ? imageOverride : image || createProductPlaceholder(product),
    imageAlt: String(product.imageAlt || '').trim(),
    theme: String(product.theme || 'linear-gradient(135deg, #1d4ed8, #0f172a)').trim(),
  };
};

const readCategories = async (env) => {
  const savedCategories = await runtimeBindings(env).productsKv.get(CATEGORIES_KEY, 'json');
  if (Array.isArray(savedCategories) && savedCategories.length) {
    const normalizedSavedCategories = savedCategories.map(normalizeCategory).filter((category) => category.id && category.label);
    const savedCategoryIds = new Set(normalizedSavedCategories.map((category) => category.id));
    // KV can retain a category list from an older deployment. Include newly
    // bundled categories so products assigned to them are not normalized back
    // into the first legacy category (for example Castrol engine oil into car
    // parts instead of "Vse za servis vozila").
    const newBundledCategories = DEFAULT_CATEGORIES
      .map(normalizeCategory)
      .filter((category) => category.id && category.label && !savedCategoryIds.has(category.id));
    return [...normalizedSavedCategories, ...newBundledCategories];
  }
  return DEFAULT_CATEGORIES;
};

const writeCategories = async (env, categories) => {
  await runtimeBindings(env).productsKv.put(CATEGORIES_KEY, JSON.stringify(categories.map(normalizeCategory), null, 2));
};

const readProducts = async (env) => {
  const categories = await readCategories(env);
  const savedProducts = await runtimeBindings(env).productsKv.get(PRODUCTS_KEY, 'json');
  if (Array.isArray(savedProducts)) {
    const bundledProductsBySku = new Map(
      DEFAULT_PRODUCTS.products.map((product) => [String(product.sku || '').trim().toUpperCase(), product])
    );
    const normalizedSavedProducts = savedProducts.map((product) => {
      const sku = String(product?.sku || '').trim().toUpperCase();
      // Older KV catalog entries can contain only the editable display fields.
      // Preserve checkout metadata from the bundled, server-trusted catalog
      // when those fields are absent. Explicit KV values remain authoritative
      // for fields that are not part of the storefront checkout opt-in below.
      const bundledProduct = bundledProductsBySku.get(sku);
      const mergedProduct = { ...(bundledProduct || {}), ...product };
      // The deployed catalog is the trusted checkout source for storefront
      // products. Old KV rows can retain checkoutEnabled:false from before a
      // product received a checkout price, even while the current storefront
      // renders its payment button. Do not let that stale flag shadow the
      // bundled, versioned opt-in. KV-only products still honor an explicit
      // false value, so administrators can disable those products normally.
      if (bundledProduct?.catalogSuspended === true) {
        // Explicit versioned sales pause: stale KV rows must not reactivate this SKU.
        // Remove catalogSuspended in products.json and update availability to resume sales.
        mergedProduct.stockStatus = 'out_of_stock';
        mergedProduct.availability = 'Ni na zalogi';
        mergedProduct.delivery = 'Dobavni rok trenutno ni znan';
        mergedProduct.checkoutEnabled = false;
        mergedProduct.cartEnabled = false;
      } else if (bundledProduct?.checkoutEnabled === true && Number(bundledProduct.checkoutAmount || 0) >= 50) {
        mergedProduct.checkoutEnabled = true;
      }
      return normalizeProduct(mergedProduct, categories);
    });
    const savedSkus = new Set(normalizedSavedProducts.map((product) => product.sku));

    // A deployment can add products before the admin KV catalog is saved again.
    // Keep those bundled products checkout-ready instead of letting an older KV
    // array hide them and return PRODUCT_NOT_AVAILABLE to the customer.
    const newBundledProducts = DEFAULT_PRODUCTS.products
      .filter((product) => !savedSkus.has(String(product.sku || '').trim().toUpperCase()))
      .map((product) => normalizeProduct(product, categories));

    return [...normalizedSavedProducts, ...newBundledProducts];
  }
  return DEFAULT_PRODUCTS.products.map((product) => normalizeProduct(product, categories));
};

const writeProducts = async (env, products) => {
  const categories = await readCategories(env);
  await runtimeBindings(env).productsKv.put(PRODUCTS_KEY, JSON.stringify(products.map((product) => normalizeProduct(product, categories)), null, 2));
};

const publicProduct = (product) => {
  const { supplierPrice, purchaseUrl, ...safeProduct } = product;
  return safeProduct;
};


const parseCheckoutItems = (body, catalog = CHECKOUT_CATALOG) => {
  const rawItems = Array.isArray(body?.items) ? body.items : body?.sku ? [{ sku: body.sku, quantity: body.quantity }] : [];
  if (!rawItems.length || rawItems.length > CHECKOUT_MAX_ITEMS) throw new Error('Košarica nima veljavnih postavk za Stripe plačilo.');

  return rawItems.map((item) => {
    const sku = String(item?.sku || '').trim().toUpperCase();
    const quantity = Number(item?.quantity ?? 1);
    if (!sku || !catalog.has(sku)) throw Object.assign(new Error('Izdelek trenutno ni na voljo za spletno plačilo.'), { code: 'PRODUCT_NOT_AVAILABLE' });
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error('Količina izdelka ni veljavna.');
    const product = catalog.get(sku);
    if (!product.active) throw Object.assign(new Error('Izdelek trenutno ni na voljo za spletno plačilo.'), { code: 'PRODUCT_NOT_AVAILABLE' });
    if (quantity > product.maxQuantity) throw new Error(`Največja dovoljena količina za ${product.name} je ${product.maxQuantity}.`);
    return { ...product, quantity };
  });
};

const createStripeCheckoutSession = async (request, env) => {
  if (request.method !== 'POST') return checkoutJson(request, { error: 'Method not allowed.' }, { status: 405, headers: { Allow: 'POST' } });
  const origin = request.headers.get('Origin') || '';
  if (origin && !ALLOWED_CHECKOUT_ORIGINS.has(origin)) return checkoutJson(request, { error: 'Ta izvor ni dovoljen za plačilo.', code: 'ORIGIN_NOT_ALLOWED' }, { status: 403 });
  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('application/json')) return checkoutJson(request, { error: 'Zahtevek mora biti v JSON obliki.' }, { status: 415 });
  if (isRateLimited(request)) return checkoutJson(request, { error: 'Preveč poskusov plačila. Poskusite znova čez nekaj minut.' }, { status: 429 });
  const readiness = getCheckoutSessionReadiness(env);
  if (!readiness.ready) {
    console.error('Stripe checkout configuration is incomplete.', { missing: readiness.missing });
    return checkoutJson(request, {
      error: 'Plačilni sistem ni pravilno konfiguriran.',
      code: 'CHECKOUT_NOT_CONFIGURED',
      missing: readiness.missing,
    }, { status: 503 });
  }
  const { stripeSecretKey } = runtimeBindings(env);

  let lineItems;
  let body;
  try {
    body = await request.json();
  } catch (error) {
    return checkoutJson(request, { error: 'Zahtevek za plačilo ni veljaven JSON.' }, { status: 400 });
  }

  try {
    // The admin panel stores the current catalog in KV. Resolve checkout prices
    // from that server-side source instead of the embedded deployment snapshot,
    // otherwise newly added products and price changes cannot reach Stripe.
    const savedProducts = await readProducts(env);
    const checkoutCatalog = buildCheckoutCatalog(savedProducts);
    lineItems = parseCheckoutItems(body, checkoutCatalog);
  } catch (error) {
    const validationMessages = [
      'Košarica nima veljavnih postavk za Stripe plačilo.',
      'Izdelek ni več na voljo za spletno plačilo.',
      'Količina izdelka ni veljavna.',
    ];
    if (error?.code === 'PRODUCT_NOT_AVAILABLE' || validationMessages.includes(error?.message) || error?.message === 'Izdelek trenutno ni na voljo za spletno plačilo.' || String(error?.message || '').startsWith('Največja dovoljena količina')) {
      return checkoutJson(request, { error: error.message, code: error.code || (error.message === 'Količina izdelka ni veljavna.' ? 'INVALID_QUANTITY' : 'INVALID_CHECKOUT') }, { status: 400 });
    }
    console.error('Could not load the trusted checkout catalog from PRODUCTS KV.', { message: error?.message || String(error) });
    return checkoutJson(request, {
      error: 'Kataloga izdelkov trenutno ni mogoče preveriti. Poskusite znova.',
      code: 'PRODUCTS_UNAVAILABLE',
    }, { status: 503 });
  }

  const orderId = createOrderId();
  const createdAt = new Date().toISOString();
  const subtotal = lineItems.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const productItems = lineItems.filter((item) => item.metadata?.type === 'product');
  const customShipping = productItems
    .map((item) => item.shippingCents)
    .filter((amount) => amount != null);
  const standardShipping = productItems.some((item) => item.shippingCents == null)
    && subtotal > 0
    && subtotal < 6000
    ? 590
    : 0;
  // A mixed cart is shipped together, so charge the highest applicable
  // product rate once rather than adding a separate parcel for every line.
  const shipping = Math.max(standardShipping, ...customShipping, 0);
  const stripeLineItems = [...lineItems];
  if (shipping) stripeLineItems.push({ sku: 'SHIPPING-SI', name: 'Dostava', priceCents: shipping, currency: 'eur', quantity: 1, metadata: { type: 'shipping' } });

  const params = new URLSearchParams();
  params.append('mode', 'payment');
  params.append('payment_method_types[0]', 'card');
  // Catalog amounts are gross retail prices. Stripe Tax therefore calculates
  // the customer's VAT from the address but extracts it from (rather than adds
  // it on top of) the amount already shown in the shop.
  params.append('automatic_tax[enabled]', 'true');
  params.append('tax_id_collection[enabled]', 'true');
  params.append('customer_creation', 'always');
  params.append('success_url', `${PRODUCTION_ORIGIN}/placilo-uspesno.html?session_id={CHECKOUT_SESSION_ID}`);
  params.append('cancel_url', `${PRODUCTION_ORIGIN}/placilo-preklicano.html`);
  stripeLineItems.forEach((item, index) => {
    params.append(`line_items[${index}][quantity]`, String(item.quantity));
    params.append(`line_items[${index}][price_data][currency]`, 'eur');
    params.append(`line_items[${index}][price_data][tax_behavior]`, 'inclusive');
    params.append(`line_items[${index}][price_data][product_data][name]`, item.sku ? `${item.name} (${item.sku})` : item.name);
    const imageUrl = getStripeProductImageUrl(item.image);
    if (imageUrl) params.append(`line_items[${index}][price_data][product_data][images][0]`, imageUrl);
    params.append(`line_items[${index}][price_data][unit_amount]`, String(item.priceCents));
    Object.entries(item.metadata || {}).forEach(([key, value]) => params.append(`line_items[${index}][price_data][product_data][metadata][${key}]`, String(value).slice(0, 120)));
    if (item.sku) params.append(`line_items[${index}][price_data][product_data][metadata][sku]`, item.sku);
  });
  params.append('client_reference_id', orderId);
  params.append('metadata[source]', 'dz-auto-trade');
  params.append('metadata[order_id]', orderId);
  params.append('metadata[order_total]', String(subtotal + shipping));
  params.append('metadata[skus]', lineItems.map((item) => `${item.quantity}x${item.sku}`).join(','));
  params.append('billing_address_collection', 'required');
  params.append('phone_number_collection[enabled]', 'true');
  if (productItems.length) ['SI', 'HR', 'AT', 'HU', 'IT'].forEach((country, index) => params.append(`shipping_address_collection[allowed_countries][${index}]`, country));
  const needsSaleVehicle = lineItems.some((item) => ['SERVICE-PRIPRAVA-PRODAJA', 'SERVICE-PRODAJNO-SVETOVANJE'].includes(item.sku));
  if (needsSaleVehicle) {
    params.append('custom_fields[0][key]', 'vozilo');
    params.append('custom_fields[0][label][type]', 'custom');
    params.append('custom_fields[0][label][custom]', 'Vozilo (znamka, model in letnik)');
    params.append('custom_fields[0][type]', 'text');
    params.append('custom_fields[0][text][minimum_length]', '3');
    params.append('custom_fields[0][text][maximum_length]', '120');
  }

  try {
    await saveOrderWithoutBlockingCheckout(env, {
      id: orderId,
      status: 'checkout_created',
      paymentStatus: 'pending',
      createdAt,
      source: 'stripe_checkout',
      currency: 'eur',
      subtotalCents: subtotal,
      shippingCents: shipping,
      totalCents: subtotal + shipping,
      lineItems: stripeLineItems.map((item) => ({ sku: item.sku, name: item.name, quantity: item.quantity, unitAmountCents: item.priceCents, type: item.metadata?.type || 'product' })),
    });

    const checkoutRequestId = String(body.checkoutRequestId || '').trim();
    const idempotencyKey = /^[a-zA-Z0-9-]{8,100}$/.test(checkoutRequestId) ? `dz-checkout-${checkoutRequestId}` : `dz-checkout-${orderId}`;
    const stripeRequest = () => fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${stripeSecretKey}`, 'Content-Type': 'application/x-www-form-urlencoded', 'Idempotency-Key': idempotencyKey },
      body: params,
    });
    let stripeResponse = await stripeRequest();
    let data = await stripeResponse.json().catch(() => ({}));
    const imageWasRejected = stripeResponse.status === 400
      && /(?:^|\[)images(?:\]|$)/i.test(String(data.error?.param || ''));
    if (imageWasRejected) {
      // Stripe can reject an otherwise valid Checkout Session when it cannot
      // process a catalog image. Validation failures do not create a Session,
      // so retry the same idempotent request once without images rather than
      // blocking payment for a cosmetic field.
      removeStripeProductImages(params);
      stripeResponse = await stripeRequest();
      data = await stripeResponse.json().catch(() => ({}));
    }
    if (!stripeResponse.ok || !data.url) {
      console.error('Stripe Checkout Session creation failed.', {
        status: stripeResponse.status,
        requestId: stripeResponse.headers.get('request-id') || '',
        type: data.error?.type || '',
        code: data.error?.code || '',
        message: data.error?.message || '',
      });
      const requestId = stripeResponse.headers.get('request-id') || '';
      const authenticationFailed = stripeResponse.status === 401;
      const permissionFailed = stripeResponse.status === 403;
      return checkoutJson(request, {
        error: authenticationFailed
          ? 'Stripe skrivni ključ ni veljaven za to okolje. Preverite STRIPE_SECRET_KEY v produkcijskem Workerju.'
          : permissionFailed
            ? 'Stripe ključ nima dovoljenja za ustvarjanje Checkout sej. Uporabite standardni skrivni ključ ali omogočite Checkout write dostop.'
            : 'Stripe plačilo trenutno ni na voljo. Poskusite znova.',
        code: authenticationFailed ? 'STRIPE_AUTHENTICATION_ERROR' : permissionFailed ? 'STRIPE_PERMISSION_ERROR' : 'STRIPE_CONNECTION_ERROR',
        requestId,
      }, { status: 502 });
    }
    await saveOrderWithoutBlockingCheckout(env, {
      id: orderId,
      status: 'checkout_redirected',
      paymentStatus: 'pending',
      createdAt,
      stripeSessionId: data.id || '',
      stripeCheckoutUrl: data.url || '',
      source: 'stripe_checkout',
      currency: 'eur',
      subtotalCents: subtotal,
      shippingCents: shipping,
      totalCents: subtotal + shipping,
      lineItems: stripeLineItems.map((item) => ({ sku: item.sku, name: item.name, quantity: item.quantity, unitAmountCents: item.priceCents, type: item.metadata?.type || 'product' })),
    });
    return checkoutJson(request, { url: data.url });
  } catch (error) {
    console.error('Unexpected Stripe checkout error.', error);
    return checkoutJson(request, { error: 'Stripe plačilo trenutno ni na voljo. Poskusite znova.', code: 'CHECKOUT_FAILED' }, { status: 502 });
  }
};



const handleStripeWebhook = async (request, env) => {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, { status: 405, headers: { Allow: 'POST' } });
  const { stripeWebhookSecret } = runtimeBindings(env);
  if (!stripeWebhookSecret) return json({ error: 'Stripe webhook is not configured.' }, { status: 500 });
  if (!runtimeBindings(env).productsKv) return json({ error: 'Order storage is not configured.', code: 'CHECKOUT_NOT_CONFIGURED', missing: ['PRODUCTS'] }, { status: 503 });
  const signature = request.headers.get('Stripe-Signature') || '';
  const payload = await request.text();
  const verified = await verifyStripeSignature(payload, signature, stripeWebhookSecret);
  if (!verified) return json({ error: 'Invalid Stripe webhook signature.' }, { status: 400 });

  let event;
  try { event = JSON.parse(payload); } catch { return json({ error: 'Invalid webhook payload.' }, { status: 400 }); }
  if (!event.id) return json({ error: 'Missing event id.' }, { status: 400 });
  const { productsKv } = runtimeBindings(env);
  const eventKey = `${WEBHOOK_EVENTS_PREFIX}${event.id}`;
  if (await productsKv.get(eventKey)) return json({ received: true, duplicate: true });
  const supportedEvents = new Set(['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'checkout.session.async_payment_failed']);
  if (!supportedEvents.has(event.type)) {
    return json({ received: true, ignored: event.type });
  }

  const session = event.data?.object || {};
  const orderId = session.metadata?.order_id || session.client_reference_id;
  if (!orderId) return json({ error: 'Missing order id.' }, { status: 400 });

  const previousOrder = (await readOrder(env, orderId)) || { id: orderId, createdAt: new Date().toISOString(), lineItems: [] };
  await saveOrder(env, {
    ...previousOrder,
    status: event.type === 'checkout.session.async_payment_failed' ? 'payment_failed' : 'paid',
    paymentStatus: event.type === 'checkout.session.async_payment_failed' ? 'failed' : (session.payment_status || 'paid'),
    stripeSessionId: session.id || previousOrder.stripeSessionId || '',
    customerEmail: session.customer_details?.email || session.customer_email || previousOrder.customerEmail || '',
    customerName: session.customer_details?.name || previousOrder.customerName || '',
    customerPhone: session.customer_details?.phone || previousOrder.customerPhone || '',
    customerAddress: session.customer_details?.address || previousOrder.customerAddress || null,
    shippingDetails: session.shipping_details || previousOrder.shippingDetails || null,
    customFields: Array.isArray(session.custom_fields)
      ? Object.fromEntries(session.custom_fields.map((field) => [field.key, field.text?.value || field.numeric?.value || field.dropdown?.value || '']))
      : (previousOrder.customFields || {}),
    totalCents: session.amount_total ?? previousOrder.totalCents,
    currency: session.currency || previousOrder.currency || 'eur',
    ...(event.type === 'checkout.session.async_payment_failed' ? { failedAt: new Date().toISOString() } : { paidAt: new Date().toISOString() }),
    stripeEventId: event.id || '',
  });
  await productsKv.put(eventKey, JSON.stringify({ processedAt: new Date().toISOString(), orderId }), { expirationTtl: 90 * 24 * 60 * 60 });

  return json({ received: true, orderId });
};

const TEAM_DATA_KEY = 'team:v1';
const accessKeyCache = new Map();
const base64UrlJson = (value) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=')), (character) => character.charCodeAt(0))));
const verifyAccessIdentity = async (request, env) => {
  const assertion = request.headers.get('Cf-Access-Jwt-Assertion') || '';
  const teamDomain = String(env.CF_ACCESS_TEAM_DOMAIN || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
  const audience = String(env.CF_ACCESS_AUD || '').trim();
  if (!assertion || !teamDomain || !audience) return null;
  try {
    const [encodedHeader, encodedPayload, signature] = assertion.split('.');
    if (!encodedHeader || !encodedPayload || !signature) return null;
    const header = base64UrlJson(encodedHeader);
    const payload = base64UrlJson(encodedPayload);
    const now = Math.floor(Date.now() / 1000);
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (header.alg !== 'RS256' || !header.kid || !audiences.includes(audience) || payload.exp <= now || payload.nbf > now + 30 || payload.iss !== `https://${teamDomain}`) return null;
    let key = accessKeyCache.get(`${teamDomain}:${header.kid}`);
    if (!key) {
      const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
      if (!response.ok) return null;
      const jwk = (await response.json()).keys?.find((candidate) => candidate.kid === header.kid);
      if (!jwk) return null;
      key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
      accessKeyCache.set(`${teamDomain}:${header.kid}`, key);
    }
    const bytes = Uint8Array.from(atob(signature.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(signature.length / 4) * 4, '=')), (character) => character.charCodeAt(0));
    const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes, new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`));
    const email = String(payload.email || '').trim().toLowerCase();
    return valid && email ? { email } : null;
  } catch { return null; }
};
const teamStore = (env) => runtimeBindings(env).productsKv;
const readTeamData = async (env) => ({ contractors: [], tasks: [], inquiries: [], deals: [], ...((await teamStore(env)?.get(TEAM_DATA_KEY, 'json')) || {}) });
const writeTeamData = async (env, data) => {
  if (!teamStore(env)) throw new Error('PRODUCTS_KV binding is required.');
  await teamStore(env).put(TEAM_DATA_KEY, JSON.stringify(data));
};
const cleanText = (value, max = 2000) => String(value || '').trim().slice(0, max);
const withoutInternal = (item) => { const { internalCostCents, ...safe } = item; return safe; };
const teamAuth = async (request, env) => {
  const identity = await verifyAccessIdentity(request, env);
  if (!identity) return null;
  const adminEmail = String(env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (identity.email === adminEmail && adminEmail) return { ...identity, role: 'admin' };
  const data = await readTeamData(env);
  const contractor = data.contractors.find((entry) => entry.email === identity.email && entry.enabled);
  return contractor ? { ...identity, role: 'contractor', name: contractor.name, contractorId: contractor.id } : null;
};
const teamView = (data, auth) => auth.role === 'admin' ? data : ({
  tasks: data.tasks.filter((item) => item.contractorEmail === auth.email).map(withoutInternal),
  inquiries: data.inquiries.filter((item) => item.contractorEmail === auth.email).map(withoutInternal),
  deals: data.deals.filter((item) => item.contractorEmail === auth.email).map(withoutInternal),
});
const TEAM_REQUEST_PREFIX = 'team:article-request:v1:';
const TEAM_INQUIRY_PREFIX = 'team:inquiry:v2:';
const TEAM_INQUIRY_STATUSES = new Set(['novo', 'v obdelavi', 'čaka na stranko', 'ponudba poslana', 'zaključeno', 'zavrnjeno']);
const listTeamInquiries = async (env) => {
  const storage = teamStore(env);
  if (!storage) throw new Error('PRODUCTS_KV binding is required.');
  const keys = [];
  let cursor;
  do {
    const page = await storage.list({ prefix: TEAM_INQUIRY_PREFIX, limit: 1000, ...(cursor ? { cursor } : {}) });
    keys.push(...page.keys.map(({ name }) => name));
    if (keys.length > 5000) throw new Error('Preveč povpraševanj za prikaz.');
    cursor = page.list_complete === false ? page.cursor : undefined;
  } while (cursor);
  return (await Promise.all(keys.map((key) => storage.get(key, 'json')))).filter(Boolean);
};
const createTeamInquiry = async (request, env, auth, data) => {
  const body = await request.json().catch(() => ({}));
  const customer = cleanText(body.customer, 160);
  const contact = cleanText(body.contact, 240);
  const details = cleanText(body.details);
  const type = cleanText(body.type, 40);
  const contractorEmail = auth.role === 'admin' ? cleanText(body.contractorEmail, 254).toLowerCase() : auth.email;
  if (!customer || !contact || !details || !type) return json({ error: 'Izpolnite vrsto, stranko, kontakt in opis.' }, { status: 400 });
  if (!data.contractors.some((entry) => entry.email === contractorEmail && entry.enabled)) return json({ error: 'Izberite aktivnega sodelavca.' }, { status: 400 });
  const now = new Date().toISOString();
  const entry = { id: crypto.randomUUID(), contractorEmail, type, customer, contact, details,
    status: 'novo', response: '', createdAt: now, updatedAt: now };
  await teamStore(env).put(`${TEAM_INQUIRY_PREFIX}${entry.id}`, JSON.stringify(entry));
  return json({ ok: true, inquiry: entry }, { status: 201 });
};
const TEAM_REQUEST_STATUSES = new Set(['novo', 'v obdelavi', 'ponudba', 'potrjeno', 'zavrnjen', 'zaključeno']);
const listArticleRequests = async (env, auth) => {
  const storage = teamStore(env);
  if (!storage) throw new Error('PRODUCTS_KV binding is required.');
  const keys = [];
  let cursor;
  do {
    const page = await storage.list({ prefix: TEAM_REQUEST_PREFIX, limit: 1000, ...(cursor ? { cursor } : {}) });
    keys.push(...page.keys.map(({ name }) => name));
    if (keys.length > 5000) throw new Error('Preveč zahtevkov za prikaz.');
    cursor = page.list_complete === false ? page.cursor : undefined;
  } while (cursor);
  const requests = (await Promise.all(keys.map((key) => storage.get(key, 'json'))))
    .filter((entry) => entry && (auth.role === 'admin' || entry.contractorEmail === auth.email));
  return requests.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
const handleArticleRequests = async (request, env, url, auth) => {
  const storage = teamStore(env);
  if (!storage) return json({ error: 'Shramba zahtevkov ni na voljo.' }, { status: 503 });
  if (request.method === 'GET' && url.pathname === '/api/team/article-requests') {
    return json({ requests: await listArticleRequests(env, auth) });
  }
  if (request.method === 'POST' && url.pathname === '/api/team/article-requests') {
    if (auth.role !== 'contractor') return json({ error: 'Zahtevek odda izvajalec.' }, { status: 403 });
    const body = await request.json().catch(() => ({}));
    const sku = cleanText(body.sku, 80);
    const article = cleanText(body.article, 160);
    const quantity = Number(body.quantity);
    const contact = cleanText(body.contact, 240);
    if (!article || !contact || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1000) {
      return json({ error: 'Vnesite artikel, kontakt in količino od 1 do 1000.' }, { status: 400 });
    }
    const now = new Date().toISOString();
    const entry = { id: crypto.randomUUID(), contractorEmail: auth.email, sku, article, quantity,
      customer: cleanText(body.customer, 160), contact, vehicle: cleanText(body.vehicle, 160),
      vin: cleanText(body.vin, 40), notes: cleanText(body.notes), status: 'novo', response: '',
      createdAt: now, updatedAt: now };
    await storage.put(`${TEAM_REQUEST_PREFIX}${entry.id}`, JSON.stringify(entry));
    return json({ ok: true, request: entry }, { status: 201 });
  }
  const match = url.pathname.match(/^\/api\/team\/article-requests\/([0-9a-f-]{36})$/);
  if (request.method === 'PATCH' && match) {
    if (auth.role !== 'admin') return json({ error: 'Dostop ni dovoljen.' }, { status: 403 });
    const key = `${TEAM_REQUEST_PREFIX}${match[1]}`;
    const entry = await storage.get(key, 'json');
    if (!entry) return json({ error: 'Zahtevek ne obstaja.' }, { status: 404 });
    const body = await request.json().catch(() => ({}));
    if (!TEAM_REQUEST_STATUSES.has(body.status)) return json({ error: 'Neveljavno stanje zahtevka.' }, { status: 400 });
    const updated = { ...entry, status: body.status, response: cleanText(body.response), updatedAt: new Date().toISOString() };
    await storage.put(key, JSON.stringify(updated));
    return json({ ok: true, request: updated });
  }
  return json({ error: 'Not found.' }, { status: 404 });
};
const handleTeamApi = async (request, env, url, auth) => {
  const data = await readTeamData(env);
  if (request.method === 'GET' && url.pathname === '/api/team/bootstrap') {
    data.inquiries = [...data.inquiries, ...await listTeamInquiries(env)].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return json({ me: auth, data: teamView(data, auth) });
  }
  if (request.method === 'POST' && url.pathname === '/api/team/inquiries') return createTeamInquiry(request, env, auth, data);
  const inquiryMatch = url.pathname.match(/^\/api\/team\/inquiries\/([0-9a-f-]{36})$/);
  if (request.method === 'PATCH' && inquiryMatch) {
    if (auth.role !== 'admin') return json({ error: 'Dostop ni dovoljen.' }, { status: 403 });
    const body = await request.json().catch(() => ({}));
    if (!TEAM_INQUIRY_STATUSES.has(body.status)) return json({ error: 'Neveljavno stanje povpraševanja.' }, { status: 400 });
    const key = `${TEAM_INQUIRY_PREFIX}${inquiryMatch[1]}`;
    const stored = await teamStore(env).get(key, 'json');
    const legacy = data.inquiries.find((entry) => entry.id === inquiryMatch[1]);
    if (!stored && !legacy) return json({ error: 'Povpraševanje ne obstaja.' }, { status: 404 });
    const updated = { ...(stored || legacy), status: body.status, response: cleanText(body.response), updatedAt: new Date().toISOString() };
    if (stored) await teamStore(env).put(key, JSON.stringify(updated));
    else {
      Object.assign(legacy, updated);
      await writeTeamData(env, data);
    }
    return json({ ok: true, inquiry: updated });
  }
  const body = await request.json().catch(() => ({}));
  const now = new Date().toISOString();
  if (auth.role === 'admin' && request.method === 'POST' && url.pathname === '/api/team/admin/contractors') {
    const email = cleanText(body.email, 254).toLowerCase();
    if (!email || !email.includes('@')) return json({ error: 'Veljaven e-poštni naslov je obvezen.' }, { status: 400 });
    const existing = data.contractors.find((item) => item.email === email);
    if (existing) Object.assign(existing, { name: cleanText(body.name, 120), enabled: body.enabled !== false, updatedAt: now });
    else data.contractors.push({ id: crypto.randomUUID(), email, name: cleanText(body.name, 120), enabled: true, createdAt: now });
  } else if (auth.role === 'admin' && request.method === 'POST' && url.pathname === '/api/team/admin/tasks') {
    const contractor = data.contractors.find((item) => item.email === cleanText(body.contractorEmail, 254).toLowerCase() && item.enabled);
    if (!contractor) return json({ error: 'Izberite aktivnega izvajalca.' }, { status: 400 });
    data.tasks.push({ id: crypto.randomUUID(), contractorEmail: contractor.email, title: cleanText(body.title, 160), instructions: cleanText(body.instructions), dueDate: cleanText(body.dueDate, 20), status: 'novo', progress: 0, notes: '', createdAt: now, updatedAt: now });
  } else if (auth.role === 'admin' && request.method === 'POST' && url.pathname === '/api/team/admin/deals') {
    data.deals.push({ id: crypto.randomUUID(), contractorEmail: cleanText(body.contractorEmail, 254).toLowerCase(), title: cleanText(body.title, 160), status: 'novo', estimatedCommissionCents: Math.max(0, Number(body.estimatedCommissionCents) || 0), confirmedCommissionCents: 0, internalCostCents: Math.max(0, Number(body.internalCostCents) || 0), createdAt: now, updatedAt: now });
  } else {
    const match = url.pathname.match(/^\/api\/team\/(tasks|deals|contractors)\/([^/]+)$/);
    if (!match || request.method !== 'PATCH') return json({ error: 'Not found.' }, { status: 404 });
    const [, collection, id] = match;
    const item = data[collection].find((entry) => entry.id === id);
    if (!item || (auth.role !== 'admin' && item.contractorEmail !== auth.email) || (collection !== 'tasks' && auth.role !== 'admin')) return json({ error: 'Dostop ni dovoljen.' }, { status: 403 });
    if (collection === 'contractors') Object.assign(item, { enabled: Boolean(body.enabled), updatedAt: now });
    if (collection === 'tasks') Object.assign(item, { status: cleanText(body.status, 30) || item.status, progress: Math.min(100, Math.max(0, Number(body.progress) || 0)), notes: cleanText(body.notes), updatedAt: now });
    if (collection === 'deals') Object.assign(item, { status: cleanText(body.status, 30) || item.status, estimatedCommissionCents: Math.max(0, Number(body.estimatedCommissionCents) || 0), confirmedCommissionCents: Math.max(0, Number(body.confirmedCommissionCents) || 0), internalCostCents: Math.max(0, Number(body.internalCostCents) || 0), updatedAt: now });
  }
  await writeTeamData(env, data);
  return json({ ok: true, data: teamView(data, auth) });
};

const VEHICLE_STATUSES = new Set(['draft', 'preparing', 'published', 'reserved', 'sold', 'withdrawn']);
const OWNERSHIP_TYPES = new Set(['own', 'commission', 'brokerage']);
const IMAGE_TYPES = { 'image/jpeg': [0xff, 0xd8, 0xff], 'image/png': [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'image/webp': [0x52, 0x49, 0x46, 0x46] };
const publicVehicle = (row, images = []) => ({
  id: row.id, make: row.make, model: row.model, variant: row.variant, modelYear: row.model_year,
  firstRegistration: row.first_registration, mileage: row.mileage, fuel: row.fuel, powerKw: row.power_kw,
  transmission: row.transmission, equipment: row.equipment, description: row.description,
  priceCents: row.price_cents, location: row.location, updatedAt: row.updated_at,
  images: images.map((image) => ({ id: image.id, url: `/api/vehicles/${row.id}/images/${image.id}`, isPrimary: Boolean(image.is_primary), sortOrder: image.sort_order })),
});
const vehicleInput = (body, previous = {}) => {
  const status = VEHICLE_STATUSES.has(body.status) ? body.status : (previous.status || 'draft');
  const ownership = OWNERSHIP_TYPES.has(body.ownershipType) ? body.ownershipType : (previous.ownership_type || 'own');
  return {
    make: cleanText(body.make, 80), model: cleanText(body.model, 80), variant: cleanText(body.variant, 120),
    modelYear: Math.min(2100, Math.max(1900, Number(body.modelYear) || 0)) || null,
    firstRegistration: cleanText(body.firstRegistration, 20), mileage: Math.max(0, Number(body.mileage) || 0),
    fuel: cleanText(body.fuel, 40), powerKw: Math.max(0, Number(body.powerKw) || 0) || null,
    transmission: cleanText(body.transmission, 60), equipment: cleanText(body.equipment, 4000),
    description: cleanText(body.description, 8000), priceCents: Math.max(0, Number(body.priceCents) || 0) || null,
    location: cleanText(body.location, 120), ownershipType: ownership, status,
    isPublic: status === 'published' && Boolean(body.isPublic), sellerName: cleanText(body.sellerName, 160),
    sellerContact: cleanText(body.sellerContact, 240), acquisitionCostCents: Math.max(0, Number(body.acquisitionCostCents) || 0) || null,
    internalNotes: cleanText(body.internalNotes, 4000), checklist: JSON.stringify(body.checklist && typeof body.checklist === 'object' ? body.checklist : {}),
  };
};
const imageType = (bytes) => {
  for (const [type, signature] of Object.entries(IMAGE_TYPES)) if (signature.every((byte, index) => bytes[index] === byte)) {
    if (type !== 'image/webp' || new TextDecoder().decode(bytes.slice(8, 12)) === 'WEBP') return type;
  }
  return '';
};
const vehicleImages = async (env, vehicleId) => (await env.VEHICLES_DB.prepare('SELECT id, content_type, byte_size, sort_order, is_primary FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order, created_at').bind(vehicleId).all()).results || [];
// Small-inventory fallback using the already configured KV namespace. Each car and
// photo has its own key so unrelated edits cannot overwrite another listing.
const KV_VEHICLE_PREFIX = 'vehicle:v1:';
const KV_VEHICLE_IMAGE_PREFIX = 'vehicle-photo:v1:';
const kvVehicleKey = (id) => `${KV_VEHICLE_PREFIX}${id}`;
const kvVehicleImageKey = (vehicleId, imageId) => `${KV_VEHICLE_IMAGE_PREFIX}${vehicleId}:${imageId}`;
const vehicleUuid = (value) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value || '');
const listKvKeys = async (storage, prefix) => {
  const keys = []; let cursor;
  do {
    const page = await storage.list({ prefix, limit: 1000, ...(cursor ? { cursor } : {}) });
    keys.push(...page.keys);
    if (keys.length > 1000) throw new Error('Največ 1000 zapisov v osnovnem načinu.');
    cursor = page.list_complete === false ? page.cursor : undefined;
  } while (cursor);
  return keys;
};
const kvVehicleImages = async (storage, vehicleId) => (await listKvKeys(storage, `${KV_VEHICLE_IMAGE_PREFIX}${vehicleId}:`))
  .filter(({ metadata }) => metadata && vehicleUuid(metadata.id))
  .map(({ metadata }) => ({ id: metadata.id, content_type: metadata.content_type,
    byte_size: metadata.byte_size, sort_order: metadata.sort_order, is_primary: metadata.is_primary ? 1 : 0,
    url: `/api/vehicles/${vehicleId}/images/${metadata.id}`, isPrimary: Boolean(metadata.is_primary), sortOrder: metadata.sort_order }))
  .sort((a, b) => a.sort_order - b.sort_order);
const listKvVehicles = async (storage) => (await Promise.all((await listKvKeys(storage, KV_VEHICLE_PREFIX))
  .map(({ name }) => storage.get(name, 'json')))).filter(Boolean);
const kvVehicleRow = (value, id, previous, now) => ({
  id, make: value.make, model: value.model, variant: value.variant, model_year: value.modelYear,
  first_registration: value.firstRegistration, mileage: value.mileage, fuel: value.fuel,
  power_kw: value.powerKw, transmission: value.transmission, equipment: value.equipment,
  description: value.description, price_cents: value.priceCents, location: value.location,
  ownership_type: value.ownershipType, status: value.status, is_public: value.isPublic ? 1 : 0,
  seller_name: value.sellerName, seller_contact: value.sellerContact,
  acquisition_cost_cents: value.acquisitionCostCents, internal_notes: value.internalNotes,
  checklist_json: value.checklist, created_at: previous?.created_at || now, updated_at: now,
});
const handleKvPublicVehicles = async (request, env, url) => {
  const storage = teamStore(env);
  if (!storage) return json({ error: 'Zaloga vozil še ni nastavljena.' }, { status: 503 });
  const imageMatch = url.pathname.match(/^\/api\/vehicles\/([^/]+)\/images\/([^/]+)$/);
  if (imageMatch && request.method === 'GET') {
    const [, vehicleId, imageId] = imageMatch;
    if (!vehicleUuid(vehicleId) || !vehicleUuid(imageId)) return json({ error: 'Not found.' }, { status: 404 });
    const row = await storage.get(kvVehicleKey(vehicleId), 'json');
    if (!row || row.status !== 'published' || !row.is_public) return json({ error: 'Not found.' }, { status: 404 });
    const image = await storage.getWithMetadata(kvVehicleImageKey(vehicleId, imageId), 'arrayBuffer');
    return image.value && image.metadata ? new Response(image.value, { headers: {
      'Content-Type': image.metadata.content_type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=120',
    } }) : json({ error: 'Not found.' }, { status: 404 });
  }
  const id = url.pathname.match(/^\/api\/vehicles\/([^/]+)$/)?.[1];
  if (request.method !== 'GET' || (id && !vehicleUuid(id))) return json({ error: 'Not found.' }, { status: 404 });
  const rows = (id ? [await storage.get(kvVehicleKey(id), 'json')] : await listKvVehicles(storage))
    .filter((row) => row && row.status === 'published' && row.is_public)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  const output = await Promise.all(rows.map(async (row) => publicVehicle(row, await kvVehicleImages(storage, row.id))));
  return id ? output[0] ? json({ vehicle: output[0] }) : json({ error: 'Not found.' }, { status: 404 }) : json({ vehicles: output });
};
const handleKvVehicleAdmin = async (request, env, url) => {
  const storage = teamStore(env);
  if (!storage) return json({ error: 'PRODUCTS_KV binding manjka.' }, { status: 503 });
  if (request.method === 'GET' && url.pathname === '/api/team/admin/vehicles') {
    const rows = await listKvVehicles(storage);
    return json({ vehicles: await Promise.all(rows.map(async (row) => ({ ...row,
      checklist: JSON.parse(row.checklist_json || '{}'), images: await kvVehicleImages(storage, row.id),
    }))) });
  }
  const imagePath = url.pathname.match(/^\/api\/team\/admin\/vehicles\/([^/]+)\/images(?:\/([^/]+))?$/);
  if (imagePath) {
    const [, vehicleId, imageId] = imagePath;
    if (!vehicleUuid(vehicleId) || (imageId && !vehicleUuid(imageId))) return json({ error: 'Not found.' }, { status: 404 });
    const row = await storage.get(kvVehicleKey(vehicleId), 'json');
    if (!row) return json({ error: 'Vozilo ne obstaja.' }, { status: 404 });
    const images = await kvVehicleImages(storage, vehicleId);
    if (request.method === 'GET' && imageId) {
      const image = await storage.getWithMetadata(kvVehicleImageKey(vehicleId, imageId), 'arrayBuffer');
      return image.value && image.metadata ? new Response(image.value, { headers: {
        'Content-Type': image.metadata.content_type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private, no-store',
      } }) : json({ error: 'Fotografija ne obstaja.' }, { status: 404 });
    }
    if (request.method === 'POST' && !imageId) {
      if (images.length >= 6) return json({ error: 'V osnovnem načinu je dovoljenih največ 6 fotografij.' }, { status: 400 });
      const form = await request.formData(); const file = form.get('image');
      if (!(file instanceof File) || file.size < 1 || file.size > 1024 * 1024) return json({ error: 'Fotografija mora biti velika največ 1 MB.' }, { status: 400 });
      const bytes = new Uint8Array(await file.arrayBuffer()); const type = imageType(bytes);
      if (!type || type !== file.type) return json({ error: 'Dovoljene so dejanske JPEG, PNG ali WebP fotografije.' }, { status: 400 });
      const id = crypto.randomUUID();
      await storage.put(kvVehicleImageKey(vehicleId, id), bytes, { metadata: { id, content_type: type,
        byte_size: file.size, sort_order: images.length, is_primary: images.length === 0, created_at: new Date().toISOString() } });
      return json({ ok: true, id });
    }
    if (request.method === 'DELETE' && imageId) {
      if (!images.some((image) => image.id === imageId)) return json({ error: 'Fotografija ne obstaja.' }, { status: 404 });
      await storage.delete(kvVehicleImageKey(vehicleId, imageId));
      return json({ ok: true });
    }
    if (request.method === 'PATCH') {
      const body = await request.json().catch(() => ({}));
      const order = imageId ? null : Array.isArray(body.imageOrder) ? [...new Set(body.imageOrder.map(String))] : [];
      if (order && (order.length !== images.length || images.some(({ id }) => !order.includes(id)))) return json({ error: 'Vrstni red fotografij ni veljaven.' }, { status: 400 });
      if (imageId && !images.some((image) => image.id === imageId)) return json({ error: 'Fotografija ne obstaja.' }, { status: 404 });
      const changes = imageId ? body.isPrimary ? images : images.filter((image) => image.id === imageId) : images;
      for (const image of changes) {
        const key = kvVehicleImageKey(vehicleId, image.id);
        const stored = await storage.getWithMetadata(key, 'arrayBuffer');
        if (!stored.value || !stored.metadata) continue;
        const metadata = { ...stored.metadata,
          sort_order: order ? order.indexOf(image.id) : image.sort_order,
          is_primary: imageId && body.isPrimary ? image.id === imageId : image.is_primary,
        };
        await storage.put(key, stored.value, { metadata });
      }
      return json({ ok: true });
    }
  }
  const id = url.pathname.match(/^\/api\/team\/admin\/vehicles\/([^/]+)$/)?.[1];
  if (!['POST', 'PATCH'].includes(request.method) || (request.method === 'PATCH' && !vehicleUuid(id))) return json({ error: 'Not found.' }, { status: 404 });
  const body = await request.json().catch(() => ({}));
  const previous = id ? await storage.get(kvVehicleKey(id), 'json') : null;
  if (id && !previous) return json({ error: 'Vozilo ne obstaja.' }, { status: 404 });
  const value = vehicleInput(body, previous || {});
  if (!value.make || !value.model) return json({ error: 'Znamka in model sta obvezna.' }, { status: 400 });
  const vehicleId = id || crypto.randomUUID();
  const row = kvVehicleRow(value, vehicleId, previous, new Date().toISOString());
  await storage.put(kvVehicleKey(vehicleId), JSON.stringify(row));
  return json({ ok: true, id: vehicleId, vehicle: { ...row, checklist: JSON.parse(row.checklist_json), images: [] } });
};
const handlePublicVehicles = async (request, env, url) => {
  if (!env.VEHICLES_DB && !env.VEHICLE_IMAGES) return handleKvPublicVehicles(request, env, url);
  if (!env.VEHICLES_DB || !env.VEHICLE_IMAGES) return json({ error: 'Zaloga vozil še ni nastavljena.' }, { status: 503 });
  const imageMatch = url.pathname.match(/^\/api\/vehicles\/([^/]+)\/images\/([^/]+)$/);
  if (request.method === 'GET' && imageMatch) {
    const row = await env.VEHICLES_DB.prepare("SELECT i.object_key, i.content_type FROM vehicle_images i JOIN vehicles v ON v.id=i.vehicle_id WHERE i.id=? AND i.vehicle_id=? AND v.status='published' AND v.is_public=1").bind(imageMatch[2], imageMatch[1]).first();
    if (!row) return json({ error: 'Not found.' }, { status: 404 });
    const object = await env.VEHICLE_IMAGES.get(row.object_key);
    return object ? new Response(object.body, { headers: { 'Content-Type': row.content_type, 'Cache-Control': 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff' } }) : json({ error: 'Not found.' }, { status: 404 });
  }
  const id = url.pathname.match(/^\/api\/vehicles\/([^/]+)$/)?.[1];
  if (request.method !== 'GET') return json({ error: 'Not found.' }, { status: 404 });
  const query = id ? "SELECT * FROM vehicles WHERE id=? AND status='published' AND is_public=1" : "SELECT * FROM vehicles WHERE status='published' AND is_public=1 ORDER BY updated_at DESC";
  const rows = id ? [await env.VEHICLES_DB.prepare(query).bind(id).first()].filter(Boolean) : ((await env.VEHICLES_DB.prepare(query).all()).results || []);
  const output = await Promise.all(rows.map(async (row) => publicVehicle(row, await vehicleImages(env, row.id))));
  return id ? (output[0] ? json({ vehicle: output[0] }) : json({ error: 'Not found.' }, { status: 404 })) : json({ vehicles: output });
};
const handleVehicleAdmin = async (request, env, url) => {
  if (!env.VEHICLES_DB && !env.VEHICLE_IMAGES) return handleKvVehicleAdmin(request, env, url);
  if (!env.VEHICLES_DB || !env.VEHICLE_IMAGES) return json({ error: 'D1/R2 binding manjka.' }, { status: 503 });
  if (request.method === 'GET' && url.pathname === '/api/team/admin/vehicles') {
    const rows = (await env.VEHICLES_DB.prepare('SELECT * FROM vehicles ORDER BY updated_at DESC').all()).results || [];
    return json({ vehicles: await Promise.all(rows.map(async (row) => ({ ...row, checklist: JSON.parse(row.checklist_json || '{}'), images: await vehicleImages(env, row.id) }))) });
  }
  const imagePath = url.pathname.match(/^\/api\/team\/admin\/vehicles\/([^/]+)\/images(?:\/([^/]+))?$/);
  if (imagePath) {
    const [vehicleId, imageId] = imagePath.slice(1); const vehicle = await env.VEHICLES_DB.prepare('SELECT id FROM vehicles WHERE id=?').bind(vehicleId).first();
    if (!vehicle) return json({ error: 'Vozilo ne obstaja.' }, { status: 404 });
    if (request.method === 'GET' && imageId) {
      const row = await env.VEHICLES_DB.prepare('SELECT object_key, content_type FROM vehicle_images WHERE id=? AND vehicle_id=?').bind(imageId, vehicleId).first();
      const object = row && await env.VEHICLE_IMAGES.get(row.object_key);
      return object ? new Response(object.body, { headers: { 'Content-Type': row.content_type, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } }) : json({ error: 'Fotografija ne obstaja.' }, { status: 404 });
    }
    if (request.method === 'POST' && !imageId) {
      const count = await env.VEHICLES_DB.prepare('SELECT COUNT(*) count FROM vehicle_images WHERE vehicle_id=?').bind(vehicleId).first();
      if (Number(count.count) >= 12) return json({ error: 'Največ 12 fotografij.' }, { status: 400 });
      const form = await request.formData(); const file = form.get('image');
      if (!(file instanceof File) || file.size < 1 || file.size > 8 * 1024 * 1024) return json({ error: 'Fotografija mora biti velika največ 8 MB.' }, { status: 400 });
      const bytes = new Uint8Array(await file.arrayBuffer()); const type = imageType(bytes);
      if (!type || type !== file.type) return json({ error: 'Dovoljene so dejanske JPEG, PNG ali WebP fotografije.' }, { status: 400 });
      const id = crypto.randomUUID(); const key = `vehicles/${vehicleId}/${id}`; const now = new Date().toISOString();
      await env.VEHICLE_IMAGES.put(key, bytes, { httpMetadata: { contentType: type } });
      try { await env.VEHICLES_DB.prepare('INSERT INTO vehicle_images (id,vehicle_id,object_key,content_type,byte_size,sort_order,is_primary,created_at) VALUES (?,?,?,?,?,?,?,?)').bind(id, vehicleId, key, type, file.size, Number(count.count), Number(count.count) === 0 ? 1 : 0, now).run(); }
      catch (error) { await env.VEHICLE_IMAGES.delete(key); throw error; }
      return json({ ok: true, images: await vehicleImages(env, vehicleId) });
    }
    if (request.method === 'DELETE' && imageId) {
      const row = await env.VEHICLES_DB.prepare('SELECT object_key, is_primary FROM vehicle_images WHERE id=? AND vehicle_id=?').bind(imageId, vehicleId).first();
      if (!row) return json({ error: 'Fotografija ne obstaja.' }, { status: 404 });
      await env.VEHICLES_DB.prepare('DELETE FROM vehicle_images WHERE id=? AND vehicle_id=?').bind(imageId, vehicleId).run();
      if (row.is_primary) await env.VEHICLES_DB.prepare('UPDATE vehicle_images SET is_primary=1 WHERE id=(SELECT id FROM vehicle_images WHERE vehicle_id=? ORDER BY sort_order, created_at LIMIT 1)').bind(vehicleId).run();
      // A failed R2 delete can only leave an unreachable orphan; it cannot
      // leave a database record pointing at a missing object.
      await env.VEHICLE_IMAGES.delete(row.object_key);
      return json({ ok: true });
    }
    if (request.method === 'PATCH' && !imageId) {
      const body = await request.json().catch(() => ({}));
      const order = Array.isArray(body.imageOrder) ? [...new Set(body.imageOrder.map(String))] : [];
      const current = await vehicleImages(env, vehicleId);
      if (order.length !== current.length || current.some(({ id }) => !order.includes(id))) return json({ error: 'Vrstni red fotografij ni veljaven.' }, { status: 400 });
      await env.VEHICLES_DB.batch(order.map((id, index) => env.VEHICLES_DB.prepare('UPDATE vehicle_images SET sort_order=? WHERE id=? AND vehicle_id=?').bind(index, id, vehicleId)));
      return json({ ok: true, images: await vehicleImages(env, vehicleId) });
    }
    if (request.method === 'PATCH' && imageId) {
      const body = await request.json().catch(() => ({}));
      if (body.isPrimary) { await env.VEHICLES_DB.prepare('UPDATE vehicle_images SET is_primary=0 WHERE vehicle_id=?').bind(vehicleId).run(); await env.VEHICLES_DB.prepare('UPDATE vehicle_images SET is_primary=1 WHERE id=? AND vehicle_id=?').bind(imageId, vehicleId).run(); }
      if (Number.isInteger(body.sortOrder)) await env.VEHICLES_DB.prepare('UPDATE vehicle_images SET sort_order=? WHERE id=? AND vehicle_id=?').bind(Math.max(0, body.sortOrder), imageId, vehicleId).run();
      return json({ ok: true, images: await vehicleImages(env, vehicleId) });
    }
  }
  const id = url.pathname.match(/^\/api\/team\/admin\/vehicles\/([^/]+)$/)?.[1];
  if (!['POST', 'PATCH'].includes(request.method) || (request.method === 'PATCH' && !id)) return json({ error: 'Not found.' }, { status: 404 });
  const body = await request.json().catch(() => ({})); const previous = id ? await env.VEHICLES_DB.prepare('SELECT * FROM vehicles WHERE id=?').bind(id).first() : {};
  if (id && !previous) return json({ error: 'Vozilo ne obstaja.' }, { status: 404 });
  const value = vehicleInput(body, previous); if (!value.make || !value.model) return json({ error: 'Znamka in model sta obvezna.' }, { status: 400 });
  const vehicleId = id || crypto.randomUUID(); const now = new Date().toISOString();
  await env.VEHICLES_DB.prepare(`INSERT INTO vehicles (id,make,model,variant,model_year,first_registration,mileage,fuel,power_kw,transmission,equipment,description,price_cents,location,ownership_type,status,is_public,seller_name,seller_contact,acquisition_cost_cents,internal_notes,checklist_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET make=excluded.make,model=excluded.model,variant=excluded.variant,model_year=excluded.model_year,first_registration=excluded.first_registration,mileage=excluded.mileage,fuel=excluded.fuel,power_kw=excluded.power_kw,transmission=excluded.transmission,equipment=excluded.equipment,description=excluded.description,price_cents=excluded.price_cents,location=excluded.location,ownership_type=excluded.ownership_type,status=excluded.status,is_public=excluded.is_public,seller_name=excluded.seller_name,seller_contact=excluded.seller_contact,acquisition_cost_cents=excluded.acquisition_cost_cents,internal_notes=excluded.internal_notes,checklist_json=excluded.checklist_json,updated_at=excluded.updated_at`).bind(vehicleId,value.make,value.model,value.variant,value.modelYear,value.firstRegistration,value.mileage,value.fuel,value.powerKw,value.transmission,value.equipment,value.description,value.priceCents,value.location,value.ownershipType,value.status,value.isPublic?1:0,value.sellerName,value.sellerContact,value.acquisitionCostCents,value.internalNotes,value.checklist,previous.created_at||now,now).run();
  return json({ ok: true, id: vehicleId });
};

// Private spare-parts CRM. No checkout, public intake or catalogue side effects.
const CRM_STATUSES = ['new', 'sourcing', 'quoted', 'confirmed', 'ordered', 'completed', 'lost'];
const CRM_TEXT_FIELDS = { customer: 200, email: 254, phone: 80, vehicle: 200, vin: 40, part: 2000, supplier: 200, source: 200, notes: 4000 };
const crmJson = (data, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
});
const crmNormalize = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Neveljavni podatki.');
  const result = {};
  for (const [field, max] of Object.entries(CRM_TEXT_FIELDS)) {
    if (typeof body[field] !== 'string' || body[field].length > max) throw new Error('Preverite dolžino vnosnih polj.');
    result[field] = body[field].trim();
  }
  if (!result.customer || !result.part) throw new Error('Vnesite stranko in iskani del.');
  if (result.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email)) throw new Error('Preverite e-poštni naslov.');
  if (!CRM_STATUSES.includes(body.status)) throw new Error('Neveljaven status.');
  result.status = body.status;
  for (const field of ['purchase_cents', 'other_cents', 'sale_cents']) {
    const value = body[field];
    if (value === null && field !== 'other_cents') result[field] = null;
    else if (!Number.isSafeInteger(value) || value < 0 || value > 1000000000) throw new Error('Preverite zneske (EUR).');
    else result[field] = value;
  }
  if (result.status === 'completed' && (result.purchase_cents === null || result.sale_cents === null)) throw new Error('Za zaključek vnesite dejanski nabavni in prodajni znesek.');
  return result;
};
const crmView = (row) => ({
  ...row,
  history: JSON.parse(row.history || '[]'),
  profit_cents: row.sale_cents == null || row.purchase_cents == null ? null : row.sale_cents - row.purchase_cents - row.other_cents,
});
const crmMonth = (date) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Ljubljana', year: 'numeric', month: '2-digit' }).format(date);
const handlePartsCrm = async (request, env, url) => {
  const origin = request.headers.get('Origin');
  if (origin && !ALLOWED_CHECKOUT_ORIGINS.has(origin)) return crmJson({ error: 'Ta izvor ni dovoljen.' }, 403);
  if (!env.CRM_DB) return crmJson({ error: 'CRM še ni konfiguriran. Povežite CRM_DB in izvedite CRM migracijo.' }, 503);
  const db = env.CRM_DB;
  const collection = '/api/admin/crm/cases';
  const id = url.pathname.match(/^\/api\/admin\/crm\/cases\/([a-f0-9-]{36})$/)?.[1];
  try {
    if (request.method === 'POST' && url.pathname === '/api/admin/crm/search') {
      if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return crmJson({ error: 'Zahtevan je JSON.' }, 415);
      const query = await request.json().catch(() => null);
      if (!query || typeof query.q !== 'string' || query.q.length > 200) return crmJson({ error: 'Neveljaven filter.' }, 400);
      const status = query.status || 'all';
      const search = query.q.trim();
      const offset = query.offset ?? 0;
      if ((status !== 'all' && !CRM_STATUSES.includes(status)) || !Number.isSafeInteger(offset) || offset < 0 || offset > 1000000) return crmJson({ error: 'Neveljaven filter.' }, 400);
      // Case and contact search is parameterized; instr avoids wildcard surprises.
      const filter = "WHERE (?='all' OR status=?) AND (?='' OR instr(lower(customer||' '||email||' '||phone||' '||vehicle||' '||vin||' '||part||' '||supplier), lower(?))>0)";
      const month = crmMonth(new Date());
      const [list, count, summary] = await db.batch([
        db.prepare(`SELECT * FROM parts_cases ${filter} ORDER BY updated_at DESC,id LIMIT 50 OFFSET ?`).bind(status, status, search, search, offset),
        db.prepare(`SELECT COUNT(*) AS total FROM parts_cases ${filter}`).bind(status, status, search, search),
        db.prepare(`SELECT
          COUNT(CASE WHEN status NOT IN ('completed','lost') THEN 1 END) AS open,
          COUNT(CASE WHEN status='quoted' THEN 1 END) AS quoted,
          COUNT(CASE WHEN status='completed' AND substr(completed_at,1,7)=? THEN 1 END) AS completed,
          COALESCE(SUM(CASE WHEN status='completed' AND substr(completed_at,1,7)=? THEN sale_cents ELSE 0 END),0) AS revenue_cents,
          COALESCE(SUM(CASE WHEN status='completed' AND substr(completed_at,1,7)=? THEN sale_cents-purchase_cents-other_cents ELSE 0 END),0) AS profit_cents FROM parts_cases`).bind(month, month, month),
      ]);
      return crmJson({ cases: list.results.map(crmView), total: count.results[0].total, summary: { ...summary.results[0], month } });
    }
    if (request.method !== 'POST' || (url.pathname !== collection && !id)) return crmJson({ error: 'Pot ni na voljo.' }, 404);
    if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return crmJson({ error: 'Zahtevan je JSON.' }, 415);
    const raw = await request.text();
    if (raw.length > 20000) return crmJson({ error: 'Vnos je predolg.' }, 413);
    let body, value;
    try { body = JSON.parse(raw); value = crmNormalize(body); }
    catch (error) { return crmJson({ error: error instanceof SyntaxError ? 'Neveljaven JSON.' : error.message }, 400); }
    const now = new Date();
    const timestamp = now.toISOString();
    const previous = id ? await db.prepare('SELECT * FROM parts_cases WHERE id=?').bind(id).first() : null;
    if (id && !previous) return crmJson({ error: 'Primer ne obstaja.' }, 404);
    if (previous && body.version !== previous.version) return crmJson({ error: 'Primer je bil medtem spremenjen. Osvežite seznam in ponovno odprite primer.' }, 409);
    const history = previous ? JSON.parse(previous.history) : [];
    if (!previous || previous.status !== value.status) history.push({ status: value.status, at: timestamp });
    if (history.length > 1000) return crmJson({ error: 'Dosežena je omejitev zgodovine statusov.' }, 400);
    // Store the local completion date for Slovenian monthly reporting.
    const completedAt = value.status === 'completed' ? previous?.completed_at || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Ljubljana', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now) : null;
    const caseId = id || crypto.randomUUID();
    const columns = [...Object.keys(CRM_TEXT_FIELDS), 'status', 'purchase_cents', 'other_cents', 'sale_cents'];
    const values = columns.map((field) => value[field]);
    if (previous) {
      const updated = await db.prepare(`UPDATE parts_cases SET ${columns.map((c) => c+'=?').join(',')},updated_at=?,completed_at=?,history=?,version=version+1 WHERE id=? AND version=?`)
        .bind(...values, timestamp, completedAt, JSON.stringify(history), caseId, body.version).run();
      if (updated.meta.changes !== 1) return crmJson({ error: 'Primer je bil medtem spremenjen. Osvežite seznam.' }, 409);
    } else {
      await db.prepare(`INSERT INTO parts_cases (id,${columns.join(',')},created_at,updated_at,completed_at,history) VALUES (${Array(columns.length+5).fill('?').join(',')})`)
        .bind(caseId, ...values, timestamp, timestamp, completedAt, JSON.stringify(history)).run();
    }
    return crmJson({ id: caseId }, previous ? 200 : 201);
  } catch {
    // No personal information, SQL details or payloads are logged or returned.
    return crmJson({ error: 'CRM ni dosegljiv. Preverite povezavo in izvedeno CRM migracijo.' }, 503);
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return checkoutJson(request, { ok: true });


    if (request.method === 'GET' && url.pathname === '/api/products') {
      try {
        return checkoutJson(request, { products: (await readProducts(env)).map(publicProduct), categories: await readCategories(env) });
      } catch (error) {
        console.error('Products KV catalog request failed.', { message: error?.message || String(error) });
        return checkoutJson(request, {
          error: 'Kataloga izdelkov trenutno ni mogoče naložiti.',
          code: 'PRODUCTS_UNAVAILABLE',
        }, { status: 503 });
      }
    }

    if (request.method === 'GET' && url.pathname === '/api/checkout-health') {
      const readiness = getCheckoutReadiness(env);
      const sessionReadiness = getCheckoutSessionReadiness(env);
      const verifyStripe = url.searchParams.get('verify') === 'stripe';
      const healthOrigin = request.headers.get('Origin') || '';
      if (verifyStripe && healthOrigin && !ALLOWED_CHECKOUT_ORIGINS.has(healthOrigin)) {
        return checkoutJson(request, { ok: false, error: 'Ta izvor ni dovoljen.', code: 'ORIGIN_NOT_ALLOWED' }, { status: 403 });
      }
      let stripeConnection = verifyStripe
        ? { ok: false, status: 0, livemode: null, chargesEnabled: null, code: 'CHECKOUT_NOT_CONFIGURED', requestId: '' }
        : null;
      if (verifyStripe && sessionReadiness.ready) {
        const { stripeSecretKey } = runtimeBindings(env);
        try {
          const stripeResponse = await fetch('https://api.stripe.com/v1/account', {
            headers: { Authorization: `Bearer ${stripeSecretKey}` },
          });
          const stripeData = await stripeResponse.json().catch(() => ({}));
          stripeConnection = {
            ok: stripeResponse.ok,
            status: stripeResponse.status,
            livemode: stripeResponse.ok ? stripeKeyMode(stripeSecretKey) === 'live' : null,
            chargesEnabled: stripeResponse.ok ? Boolean(stripeData.charges_enabled) : null,
            code: stripeResponse.ok
              ? 'STRIPE_CONNECTED'
              : stripeResponse.status === 401
                ? 'STRIPE_AUTHENTICATION_ERROR'
                : stripeResponse.status === 403 ? 'STRIPE_PERMISSION_ERROR' : 'STRIPE_CONNECTION_ERROR',
            requestId: stripeResponse.headers.get('request-id') || '',
          };
        } catch {
          stripeConnection = { ok: false, status: 0, livemode: null, chargesEnabled: null, code: 'STRIPE_CONNECTION_ERROR', requestId: '' };
        }
      }
      return checkoutJson(request, {
        // `ready` describes the customer-facing checkout. A webhook is highly
        // recommended for order reconciliation, but Stripe does not require it
        // to create a Checkout Session and redirect the customer.
        ok: sessionReadiness.ready,
        environment: 'production',
        ready: sessionReadiness.ready,
        checkoutReady: sessionReadiness.ready,
        orderTrackingReady: readiness.configuration.productsKv && readiness.configuration.stripeWebhookSecret,
        stripeKeyMode: readiness.configuration.stripeKeyMode,
        configuration: readiness.configuration,
        missing: sessionReadiness.missing,
        missingRecommended: readiness.configuration.stripeWebhookSecret ? [] : ['STRIPE_WEBHOOK_SECRET'],
        stripeConnection,
      }, { status: sessionReadiness.ready ? 200 : 503 });
    }

    if (url.pathname === '/api/checkout') {
      return createStripeCheckoutSession(request, env);
    }

    if (url.pathname === '/api/stripe-webhook') {
      return handleStripeWebhook(request, env);
    }

    if (url.pathname.startsWith('/api/vehicles')) return handlePublicVehicles(request, env, url);

    if (url.pathname.startsWith('/api/team/')) {
      const origin = request.headers.get('Origin');
      if (origin && !ALLOWED_CHECKOUT_ORIGINS.has(origin)) return json({ error: 'Ta izvor ni dovoljen.' }, { status: 403 });
      const auth = await teamAuth(request, env);
      if (!auth) return json({ error: 'Veljavna prijava ali odobritev manjka.' }, { status: 401 });
      if (url.pathname === '/api/team/login') return Response.redirect(`${PRODUCTION_ORIGIN}/dz-app.html#ekipa`, 302);
      if (url.pathname === '/api/team/logout') {
        const teamDomain = String(env.CF_ACCESS_TEAM_DOMAIN || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
        return Response.redirect(`https://${teamDomain}/cdn-cgi/access/logout`, 302);
      }
      if (url.pathname.startsWith('/api/team/admin/') && auth.role !== 'admin') return json({ error: 'Samo administrator.' }, { status: 403 });
      if (url.pathname.startsWith('/api/team/admin/vehicles')) return handleVehicleAdmin(request, env, url);
      if (url.pathname.startsWith('/api/team/article-requests')) return handleArticleRequests(request, env, url, auth);
      return handleTeamApi(request, env, url, auth);
    }

    if (url.pathname.startsWith('/api/admin/')) {
      const auth = await teamAuth(request, env);
      if (!auth || auth.role !== 'admin') return json({ error: 'Admin access required.' }, { status: auth ? 403 : 401 });
      if (url.pathname.startsWith('/api/admin/crm/')) return handlePartsCrm(request, env, url);
    }

    if (request.method === 'GET' && url.pathname === '/api/admin/products') {
      return json({ products: await readProducts(env), categories: await readCategories(env) });
    }

    if (request.method === 'GET' && url.pathname === '/api/admin/orders') {
      return json({ orders: await listOrders(env) });
    }

    if (request.method === 'POST' && url.pathname === '/api/admin/products') {
      const body = await request.json().catch(() => null);
      const categories = await readCategories(env);
      const product = normalizeProduct(body?.product || {}, categories);
      const originalSku = String(body?.originalSku || product.sku).trim().toUpperCase();

      if (!product.name || !product.sku) {
        return json({ error: 'Product name and SKU are required.' }, { status: 400 });
      }

      const products = await readProducts(env);
      const withoutCurrent = products.filter((item) => item.sku !== originalSku && item.sku !== product.sku);
      withoutCurrent.push(product);
      withoutCurrent.sort((a, b) => a.name.localeCompare(b.name, 'sl'));
      await writeProducts(env, withoutCurrent);
      return json({ products: withoutCurrent });
    }

    if (request.method === 'POST' && url.pathname === '/api/admin/categories') {
      const body = await request.json().catch(() => null);
      const category = normalizeCategory(body?.category || {});
      const originalId = slugify(body?.originalId || category.id);
      if (!category.id || !category.label) return json({ error: 'Category name and ID are required.' }, { status: 400 });
      const categories = await readCategories(env);
      const nextCategories = categories.filter((item) => item.id !== originalId && item.id !== category.id);
      nextCategories.push(category);
      nextCategories.sort((a, b) => a.label.localeCompare(b.label, 'sl'));
      await writeCategories(env, nextCategories);
      return json({ categories: nextCategories });
    }

    const categoryDeleteMatch = url.pathname.match(/^\/api\/admin\/categories\/([^/]+)$/);
    if (request.method === 'DELETE' && categoryDeleteMatch) {
      const id = slugify(decodeURIComponent(categoryDeleteMatch[1]));
      const products = await readProducts(env);
      if (products.some((product) => product.category === id)) return json({ error: 'Category contains products.' }, { status: 409 });
      const nextCategories = (await readCategories(env)).filter((category) => category.id !== id);
      await writeCategories(env, nextCategories);
      return json({ categories: nextCategories });
    }

    const deleteMatch = url.pathname.match(/^\/api\/admin\/products\/([^/]+)$/);
    if (request.method === 'DELETE' && deleteMatch) {
      const sku = decodeURIComponent(deleteMatch[1]).trim().toUpperCase();
      const products = await readProducts(env);
      const nextProducts = products.filter((item) => item.sku !== sku);
      await writeProducts(env, nextProducts);
      return json({ products: nextProducts });
    }

    return json({ error: 'Not found.' }, { status: 404 });
  },
};
