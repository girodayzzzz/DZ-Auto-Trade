"""Deployment configuration regression checks."""

from pathlib import Path
import tomllib


ROOT = Path(__file__).resolve().parents[1]


def test_dashboard_runtime_bindings_survive_deployments() -> None:
    config = tomllib.loads((ROOT / "wrangler.toml").read_text(encoding="utf-8"))

    assert config.get("keep_vars") is True, (
        "Wrangler deployments must preserve dashboard-managed variables and secrets"
    )
    kept_bindings = config.get("unsafe", {}).get("metadata", {}).get("keep_bindings", [])
    assert {"kv_namespace", "plain_text", "secret_text"}.issubset(kept_bindings), (
        "Wrangler deployments must retain dashboard-managed KV, variables, and secrets"
    )


def test_protected_worker_identity_and_secrets_stay_dashboard_managed() -> None:
    config = tomllib.loads((ROOT / "wrangler.toml").read_text(encoding="utf-8"))

    assert config.get("name") == "dz-auto-trade-products"
    assert config.get("main") == "cloudflare-worker.js"
    assert "vars" not in config, "Worker variables and secrets must remain dashboard-managed"
    assert config.get("kv_namespaces") == [{
        "binding": "PRODUCTS_KV",
        "id": "f3b4234150054881b5d6eb22e9a73fed",
    }], "Worker deployments must preserve the production checkout KV binding"

    routes = config.get("routes", [])
    assert routes == [
        {"pattern": "dzautotrade.si/api/*", "zone_name": "dzautotrade.si"},
        {"pattern": "www.dzautotrade.si/api/*", "zone_name": "dzautotrade.si"},
    ]
    assert config.get("observability", {}).get("enabled") is True
    assert config.get("observability", {}).get("head_sampling_rate") == 1


def test_checkout_worker_deploy_requires_manual_authorization() -> None:
    workflow = (ROOT / ".github/workflows/deploy-worker.yml").read_text(encoding="utf-8")

    assert "cloudflare/wrangler-action@v3" in workflow
    assert "CLOUDFLARE_API_TOKEN" in workflow
    assert "CLOUDFLARE_ACCOUNT_ID" in workflow
    assert "command: deploy --keep-vars" in workflow
    assert "node tests/checkout_worker.test.mjs" in workflow
    assert "https://dzautotrade.si/api/checkout-health?verify=stripe" in workflow
    assert "https://www.dzautotrade.si/api/checkout-health?verify=stripe" in workflow
    assert "!health.checkoutReady || !health.stripeConnection?.ok" in workflow
    assert "STRIPE_SECRET_KEY" not in workflow
    assert "STRIPE_WEBHOOK_SECRET" not in workflow
    assert "secrets: |" not in workflow


def test_pages_checkout_fallback_reuses_existing_worker_route() -> None:
    source = (ROOT / "functions/checkout-api.js").read_text(encoding="utf-8")

    assert "import worker from '../cloudflare-worker.js'" in source
    assert "url.pathname = '/api/checkout'" in source
    assert "worker.fetch(new Request(url, request), env)" in source


def test_crm_config_is_optional_and_separate(tmp_path):
    import subprocess
    import sys
    generator = ROOT / "tools/configure_vehicle_bindings.py"
    crm_id = "12345678-1234-1234-1234-123456789abc"
    vehicle_id = "87654321-4321-4321-4321-cba987654321"
    output = tmp_path / "generated.toml"
    def generate(*args):
        return subprocess.run([sys.executable, str(generator), "--source", str(ROOT / "wrangler.toml"), "--output", str(output), *args], capture_output=True)
    assert generate().returncode == 0
    assert "d1_databases" not in tomllib.loads(output.read_text())
    assert generate("--crm-id", crm_id).returncode == 0
    config = tomllib.loads(output.read_text())
    assert config["d1_databases"] == [{"binding":"CRM_DB", "database_name":"dz-auto-trade-crm", "database_id":crm_id, "migrations_dir":"crm-migrations"}]
    assert config["keep_vars"] is True
    assert generate("--crm-id", crm_id, "--d1-id", vehicle_id).returncode == 0
    config = tomllib.loads(output.read_text())
    assert {db["binding"]:db["migrations_dir"] for db in config["d1_databases"]} == {"CRM_DB":"crm-migrations","VEHICLES_DB":"migrations"}
    assert generate("--crm-id", vehicle_id, "--d1-id", vehicle_id).returncode != 0
    assert generate("--crm-id", "invalid").returncode != 0
