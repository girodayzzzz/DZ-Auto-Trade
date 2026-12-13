# Deployment safety (December 2026)

The 12 Dec deployment failed with a missing Cloudflare token; Pages deployment succeeded and the existing checkout health endpoint returned live-ready. Do not rotate Stripe keys or overwrite KV.

- In GitHub Settings > Secrets and variables > Actions, verify repository secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. Use a restricted Cloudflare token valid for the existing Worker/account and routes. Never paste credentials in an issue or PR.
- Pull requests run tests only. Workflow-only changes do not trigger a Worker deploy on merge. Manual runs default to tests only; enable deploy_worker only on main after reviewing the diff and configuration. Ordinary runtime changes merged to main still deploy automatically.
- No workflow runs database migrations. A push changing schema/binding files stops before deployment. If migration is ever needed, separately review backups, tenant and schema, obtain authorization, and use a dedicated owner-controlled procedure. Manual deploy is not a migration approval.
- After an authorized deploy, verify checkout health on both hostnames and verify webhook delivery in Stripe Dashboard; no live purchase is needed for basic health. An actual end-to-end transaction needs explicit approval or a separate Stripe test environment.
- Check main branch protections (required reviews and CI), Cloudflare Access paths including alternate hostnames, and HTTP security headers from the dashboard. No dashboard or credentials were changed in this PR.
- Advanced vehicle inventory schema changes, B2B accounts and persistent customer/CRM IDs are deferred; no database schema or binding changes are included.
