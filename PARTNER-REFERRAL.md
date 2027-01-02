# DZ Auto Trade – partnerske povezave V1

## Pred objavo

- Cloudflare Pages mora objaviti tudi `functions/partner-referral/validate.js` na poti `/partner-referral/validate`. Ne preusmerjajte je na Worker za checkout. Produkcijski izvor je `https://dzautotrade.si` ali `https://www.dzautotrade.si` z ujemajočim se gostiteljem. Na naslovih `pages.dev` preverjanje namenoma ni omogočeno. Za predogled uporabite lokalno simulacijo. Statična objava brez Pages Functions ne more preveriti kode.
- Ne potrebujete novih ključev, vezav, baz, SQL-migracij, obrazcev ali sprememb v Stripe. Pred objavo potrdite obvestila o zasebnosti, roke hrambe, nastavitve Formspree in pravila pripisa. Pri povpraševanju v imenu stranke jo ob prvem stiku obvestite o viru podatkov in obdelavi.
- Register sprejema P001–P010. Ne vključuje imen ali provizij. Koda je javna oznaka, ne geslo, popust ali dokaz identitete. K001 ni aktivna. Za izklop odstranite kodo iz nabora `activeCodes` in objavite novo različico Pages. Kode ne dodelite drugi osebi.

## Preizkus po objavi in pred deljenjem

1. Na telefonu v zasebnem oknu odprite `https://dzautotrade.si/avto-deli-povprasevanje.html?ref=P001#povprasevanje`. Preverite, da se prikaže P001 in da po izbiri »Uporabi kodo« polje pri oddaji vsebuje P001. V obrazcu lahko izberete tudi »Nadaljuj brez kode« ali kodo odstranite.
2. Z lastnimi kontaktnimi podatki oddajte eno testno povpraševanje z oznako TEST – P001. Ne vnašajte VIN-a stranke in ne opravite plačila. V e-pošti preverite partnersko kodo, način oddaje, vir kode in ID. Test izključite iz poslovne evidence. Če koda ni potrjena, preverite pot Pages in objavo pred razpošiljanjem povezav.
3. V zasebni evidenci Google Sheets zabeležite kodo, partnerja, začetek veljavnosti z uro, konec in sklic na pogodbo. Nato posredujte samo njegovo povezavo. Druge proste kode dodelite enako brez nove objave. Vnos v Sheets ni tehnični vklop ali izklop. Pri koncu sodelovanja označite čas v evidenci in izklopite kodo na strežniku.
4. Dodatne poti: `/?ref=P001`, `/trgovina.html?ref=P001`, `/avto-trznica.html?ref=P001`, `/product.html?sku=DZ-N06&ref=P001` ali `/izdelki/izdelek-amc-glava-motorja-vw-skoda-in-audi-1-6-tdi.html?ref=P001`. Pri drugih izdelkih dodajte parameter pred sidrom. Na vsaki novi strani obiskovalec lahko potrdi ali zavrne uporabo. Brez shranjevanja v brskalnik, sledenja klikom ali 30-dnevnega pripisa.

## Obravnava priporočil

- Kodo preverjamo pri izbiri in ponovno pred oddajo. Pri oddaji za stranko je potrebna dodatna izjava o dovoljenju. Priporočilo v e-pošti ali notranjih opombah CRM ni potrjen posel. Formspree sprejema tudi neposredne oddaje, zato polja niso dokaz, da je uporabnik res partner.
- Preverite izvirno sporočilo, ID, stranko, čas oddaje in takrat veljavno dodelitev. Prosta koda ne dobi pripisa za nazaj. Sporne primere in morebitne dvojnike preverite ročno. Ob ponovni oddaji nespremenjenega obrazca po napaki se ohrani ID. To ni strežniška zaščita pred ponovitvami.
- Provizijo evidentirajte šele po potrjeni realizaciji skladno s pogodbo. Neposredni nakupi brez povpraševanja nimajo samodejnega pripisa. Sistem ne spreminja cene, košarice, plačil ali pogojev provizije.
