# Preverjanje checkouta v Codespaces

Po dodajanju izdelkov v `products.json` v terminalu Codespaces zaženite:

```bash
python tools/sync_checkout_catalog.py
python tools/generate_product_pages.py
python tests/checkout_assets_test.py
python tests/seo_audit.py
python tests/wrangler_config_test.py
node tests/checkout_client_test.mjs
node tests/checkout_worker.test.mjs
node tests/checkout_security.test.mjs
git status --short
```

Prvi ukaz preveri SKU-je, cene in slike ter nov izdelek samodejno doda v zaupanja
vreden katalog Stripe Workerja. Če je napaka, izpiše točen SKU in razlog. Nato
generator ponovno izdela strani izdelkov, testi pa preverijo checkout pred objavo.

Za preverjanje brez spreminjanja datotek uporabite:

```bash
python tools/sync_checkout_catalog.py --check
```

Ob vsaki spremembi `products.json` GitHub Actions pred objavo sam izvede
sinhronizacijo in checkout teste. Tako nov izdelek ne ostane samo v trgovini,
ampak se z isto ceno vključi tudi v strežniški Stripe katalog.

## Začasno onemogočen izdelek (DZ-CP035)

CarPro Spotless 2.0 Cleaner 500ml je trenutno nedobavljiv. Izrecna oznaka
`catalogSuspended: true` v `products.json` prepreči, da bi stari KV zapis
pomotoma znova omogočil nakup. Za ponovno prodajo odstranite oznako,
posodobite stanje zaloge, dobavni rok, `checkoutEnabled` in `cartEnabled`,
uskladite prodajni zapis v administraciji ter zaženite obstoječe korake
sinhronizacije in testiranja. Za to ni potrebna podatkovna migracija.
