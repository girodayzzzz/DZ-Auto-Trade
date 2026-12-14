# Deployment safety (December 2026)

The 12 Dec deployment failed with a missing Cloudflare token; Pages deployment succeeded and the existing checkout health endpoint returned live-ready. Do not rotate Stripe keys or overwrite KV.

- In GitHub Settings > Secrets and variables > Actions, verify repository secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. Use a restricted Cloudflare token valid for the existing Worker/account and routes. Never paste credentials in an issue or PR.
- Pull requests and pushes to main run tests only. Manual runs default to tests and read-only preflight; deployment requires explicit confirmation on main.
- No workflow runs database migrations. Live binding discrepancies block deployments. If migration is ever needed, separately review backups, tenant and schema, obtain authorization, and use a dedicated owner-controlled procedure. Manual deploy is not a migration approval.
- After an authorized deploy, verify checkout health on both hostnames and verify webhook delivery in Stripe Dashboard; no live purchase is needed for basic health. An actual end-to-end transaction needs explicit approval or a separate Stripe test environment.
- Check main branch protections (required reviews and CI), Cloudflare Access paths including alternate hostnames, and HTTP security headers from the dashboard. No dashboard or credentials were changed in this PR.
- Advanced vehicle inventory schema changes, B2B accounts and persistent customer/CRM IDs are deferred; no database schema or binding changes are included.

## Manual-only deployment follow-up

Main pushes now run tests only. From Actions > Test and deploy checkout Worker > Run workflow, leave deploy_worker unchecked and verify_cloudflare checked to validate the token and existing Worker using GET only. No credential values or API bodies are printed. The preflight checks the live KV/D1/R2 resources against the actual deploy configuration and confirms Stripe secret binding names without reading secret values. A mismatch stops the workflow, not modifies the live resources. A successful GET cannot prove write permission.

Only when the owner separately authorizes a deployment: select main, check deploy_worker, enter exactly DEPLOY dz-auto-trade-products in deployment_confirmation and run. The deployment job requires successful tests and preflight, repeats binding verification and uses --keep-vars. It does not run migrations. Review route scope, token permissions and rollback version in Cloudflare before authorizing.

On 14 Dec 2026, the owner-requested one-time read-only GitHub Actions preflight on PR #284 succeeded: token active, existing Worker accessible, configured resource bindings and Stripe secret names confirmed. The deploy job was skipped. The temporary PR preflight trigger was removed; future credential checks require manual dispatch. See https://github.com/girodayzzzz/DZ-Auto-Trade/actions/runs/49183540720.
