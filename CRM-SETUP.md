# CRM rezervnih delov – namestitev in uporaba

CRM je zaseben del `/admin-panel.html#parts-crm`. Dostop je omejen na
administratorja, ki ga obstoječi Cloudflare Access JWT in Worker preverita
pri vsaki zahtevi. Osebni podatki se ne shranjujejo v repozitorij,
localStorage, katalog ali checkout KV. Iskanje uporablja telo POST, ne URL.

## Enkratna nastavitev po mergu

**Ne izvajajte ukazov za vozila ali checkout.** CRM uporablja novo, samostojno
D1 zbirko. Če CRM_DB še ni nastavljen, CRM prikaže obvestilo, ostali API-ji
pa delujejo kot doslej. Merge ne izvaja D1 migracij ali Worker deploymenta.

1. V Codespaces, na aktualnem main:

   ```bash
   git switch main
   git pull --ff-only origin main
   npx wrangler@4.173.1 whoami
   npx wrangler@4.173.1 d1 list
   ```

   Preverite, da ste v pravilnem Cloudflare računu. Če zbirka
   `dz-auto-trade-crm` še ne obstaja, jo ustvarite:

   ```bash
   npx wrangler@4.173.1 d1 create dz-auto-trade-crm
   ```

2. Uporabite ID **te** zbirke (ne ID zbirke za vozila, KV ali računa):

   ```bash
   read -rp "CRM D1 database ID: " CRM_D1_DATABASE_ID
   python tools/configure_vehicle_bindings.py --crm-id "$CRM_D1_DATABASE_ID"
   npx wrangler@4.173.1 d1 migrations list dz-auto-trade-crm --remote --config wrangler.generated.toml
   npx wrangler@4.173.1 d1 migrations apply dz-auto-trade-crm --remote --config wrangler.generated.toml
   npx wrangler@4.173.1 d1 migrations list dz-auto-trade-crm --remote --config wrangler.generated.toml
   ```

   Za prvo izdajo je potrebna samo `crm-migrations/0001_parts_crm.sql`.
   Datoteka `wrangler.generated.toml` je ignorirana v Gitu. Ne uporabljajte
   tako ustvarjene konfiguracije za neposreden deploy.

3. V GitHub Settings → Secrets and variables → Actions → Variables nastavite
   `CRM_D1_DATABASE_ID` na isti ID. Obstoječe spremenljivke, zlasti
   `VEHICLES_D1_DATABASE_ID`, ne spreminjajte.

4. V Cloudflare Workers & Pages → **dz-auto-trade-products** → Bindings
   dodajte samo D1 binding z imenom **CRM_DB**, cilj **dz-auto-trade-crm**.
   Obstoječih vezav, Stripe skrivnosti, rout ali spremenljivk ne spreminjajte.
   Ročno dodajanje je potrebno, ker varnostni preflight namerno zavrne
   kakršno koli neusklajeno produkcijsko vezavo. Če dashboard zahteva
   objavo spremembe vezave, najprej preverite, da se ohrani prav vsaka
   obstoječa vezava; ob dvomu postopek ustavite.

5. V GitHub Actions → **Test and deploy checkout Worker** → Run workflow
   na `main` najprej izvedite samo preverjanje:
   `verify_cloudflare=true`, `deploy_worker=false`. Šele po uspehu
   ponovno zaženite workflow z `verify_cloudflare=true`,
   `deploy_worker=true`, `deployment_confirmation=DEPLOY dz-auto-trade-products`.
   Workflow pred objavo ponovno preveri vezave in po objavi preveri Stripe.
   Ne uporabljajte neposrednega `wrangler deploy`.

6. Preverite prijavo kot administrator in kot neodobren uporabnik,
   ustvarite sintetični primer brez resničnih osebnih podatkov in
   preverite statuse, zneske in zgodovino. Ne uporabljajte pravega
   plačila samo za test. Testni primer označite kot nerealiziran.

## Uporaba

- V **Novo povpraševanje → Prilepi povpraševanje iz Formspreeja** prilepite
  besedilo enega hitrega ali podrobnega povpraševanja za rezervne dele.
  Potrebni sta oznaki `Ime` in `Iskani del`. Izberite **Izpolni polja**.
  Obdelava je lokalna, brez dostopa do e-pošte. Izvirno besedilo se ne
  pošlje v CRM. Pred klikom **Shrani primer** preverite podatke, zlasti VIN.
  Vrsta in kategorija dela, kataloška številka ter sporočilo so v internih
  opombah. Uvoz ne prepiše vnesenih podatkov. Ročni vnos ostaja na voljo.
  Za ta dodatek ni potrebna nova migracija ali objava Workerja.
- Vnesite stranko, vozilo, dele, dobavitelja, nabavni znesek in druge
  neposredne stroške ter prodajno ceno. Vsi zneski so skupni in brez DDV.
- CRM izračuna bruto zaslužek (prodaja minus nabava minus drugi neposredni
  stroški) ter maržo glede na prodajo. Ni računovodski čisti dobiček.
- Osnutek ponudbe ne vključuje dobavitelja, nabavne cene ali internih opomb.
  Pred pošiljanjem preverite končno ceno z DDV, dobavljivost in pogoje.
- Statusi: novo, iskanje, ponudba poslana, potrjeno, naročeno, zaključeno,
  nerealizirano. Zaključek zahteva vnos dejanskih zneskov. Mesečni pregled
  upošteva zaključene primere in lokalni slovenski datum zaključka,
  ne Stripe plačil ali računovodskih podatkov.
- Ponovno odpiranje zaključenega primera ga odstrani iz realizacije;
  pri ponovnem zaključku se zabeleži nov datum.
- Pred vnosom resničnih osebnih podatkov preverite obstoječa pravila
  Cloudflare Access in določite hrambo/brisanje ter varnostne kopije CRM.
  V prvi različici ni avtomatskega brisanja, izvoza ali masovnega uvoza;
  ne brišite podatkov brez preverjene zahteve in ustreznega postopka.
