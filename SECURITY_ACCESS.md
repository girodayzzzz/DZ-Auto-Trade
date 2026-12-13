# Dostop do zasebnih strani

Zasebne strani niso objavljene v navigaciji, zemljevidu strani ali iskalnikih. To zmanjšuje nenamerno razkritje, **ni pa varnostni mehanizem**: URL lahko kdorkoli ugane ali dobi iz zgodovine brskalnika.

Pred objavo v Cloudflare Access ustvarite eno aplikacijo za naslednje poti in jo omejite na administratorja ter odobrene e-poštne naslove izvajalcev:

- `https://dzautotrade.si/dz-app.html`
- `https://dzautotrade.si/admin-panel.html`
- `https://dzautotrade.si/android-app.html`
- `https://dzautotrade.si/api/team/*`
- `https://dzautotrade.si/api/admin/*`

Pravilnik naj uporablja preverjanje identitete prek e-pošte z enkratno kodo (ali izbranega ponudnika identitete), brez pravilnika `Allow everyone`. Za administratorja določite ločeno skupino. Po objavi preverite v zasebnem oknu, da neodobren obiskovalec ne more odpreti nobene od navedenih poti.

Aplikacijski API dodatno preverja vlogo prijavljenega uporabnika, zato izvajalec ne more uporabljati administratorskih API-jev. Cloudflare Access pa mora ostati nameščen pred zasebnimi statičnimi stranmi in API-ji, saj ščiti že prvi dostop do vsebine.

## December audit follow-up
The public repository catalog contains populated supplier purchasing metadata. This predates the audit; the public API already strips these fields, but that cannot protect static files or Git history. Run `python tools/audit_public_catalog.py` for field counts only. After exporting those fields to a private owner-controlled store, explicitly approve a separate remediation; public Git history may still retain older values. Do not delete business records as a cleanup shortcut.

Validate Cloudflare Access on the custom domain, www, and alternate hosting origin; static noindex/referrer policies cannot replace access control. Test unapproved user (401/403 or login gate), approved contractor (admin endpoints forbidden), admin (authorized read). Verify no-store on private responses, HTTP security headers, and GitHub main protection in the dashboards. Do not change access policies or Stripe secrets in this PR. A Revenue Agent should have a dedicated least-privilege read-only API, never an administrator credential.
