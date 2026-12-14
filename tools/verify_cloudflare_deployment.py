#!/usr/bin/env python3
"""Read-only deployment preflight. Never print credentials or API response bodies."""
import json
import os
import re
import sys
import tomllib
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import HTTPRedirectHandler, Request, build_opener

BASE = "https://api.cloudflare.com/client/v4"
WORKER = "dz-auto-trade-products"


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def get(path, token, label):
    request = Request(BASE + path, headers={"Authorization": "Bearer " + token}, method="GET")
    try:
        with build_opener(NoRedirect()).open(request, timeout=25) as response:
            body = json.load(response)
    except HTTPError as exc:
        raise RuntimeError(f"{label}: HTTP {exc.code}") from None
    except (URLError, TimeoutError, ValueError, OSError):
        raise RuntimeError(f"{label}: network or invalid response") from None
    if not isinstance(body, dict) or body.get("success") is not True:
        raise RuntimeError(f"{label}: API did not confirm success")
    return body.get("result")


def match_bindings(config, live):
    if config.get("name") != WORKER or config.get("keep_vars") is not True:
        raise RuntimeError("Unexpected Worker identity or variable preservation disabled")
    kept = set(config.get("unsafe", {}).get("metadata", {}).get("keep_bindings", []))
    if not {"kv_namespace", "plain_text", "secret_text"} <= kept:
        raise RuntimeError("Binding preservation settings are incomplete")
    if not isinstance(live, list) or any(not isinstance(b, dict) for b in live):
        raise RuntimeError("Live binding metadata not available")
    actual = {b.get("name"): b for b in live}
    expected = {}
    for table, binding_type, config_key, api_key in [
        ("kv_namespaces", "kv_namespace", "id", "namespace_id"),
        ("d1_databases", "d1", "database_id", "database_id"),
        ("r2_buckets", "r2_bucket", "bucket_name", "bucket_name"),
    ]:
        for b in config.get(table, []):
            expected[b["binding"]] = binding_type
            existing = actual.get(b["binding"], {})
            if existing.get("type") != binding_type or existing.get(api_key) != b.get(config_key):
                raise RuntimeError("Live resource binding differs from deploy configuration; stop for review")
    if "PRODUCTS_KV" not in expected:
        raise RuntimeError("Checkout KV binding missing from deploy configuration")
    for name, b in actual.items():
        if name not in expected and b.get("type") not in kept:
            raise RuntimeError("Additional live binding is not explicitly preserved; stop for review")
    if not any(actual.get(name, {}).get("type") == "secret_text" for name in
               ("STRIPE_SECRET_KEY", "STRIPE_API_KEY", "STRIPE_LIVE_SECRET_KEY")):
        raise RuntimeError("Stripe payment secret binding could not be confirmed")
    if not any(actual.get(name, {}).get("type") == "secret_text" for name in
               ("STRIPE_WEBHOOK_SECRET", "STRIPE_ENDPOINT_SECRET", "STRIPE_WEBHOOK_SIGNING_SECRET", "STRIPE_HOOK_SECRET")):
        raise RuntimeError("Stripe webhook secret binding could not be confirmed")


def verify(config, token, account):
    if not token or not re.fullmatch(r"[0-9a-fA-F]{32}", account or ""):
        raise RuntimeError("Missing Cloudflare token or malformed account ID")
    status = get("/user/tokens/verify", token, "Token verification")
    if not isinstance(status, dict) or status.get("status") != "active":
        raise RuntimeError("Cloudflare token not active")
    print("Cloudflare token is active.")
    path = f"/accounts/{account}/workers/scripts/{WORKER}"
    deployments = get(path + "/deployments", token, "Existing Worker lookup")
    if not isinstance(deployments, (dict, list)):
        raise RuntimeError("Worker deployment metadata not available")
    print("Account and existing Worker accessible.")
    settings = get(path + "/settings", token, "Existing Worker binding metadata")
    match_bindings(config, settings.get("bindings") if isinstance(settings, dict) else None)
    print("Existing resource bindings and Stripe secret names confirmed. No writes performed.")


def main():
    try:
        config = tomllib.loads(Path(sys.argv[1]).read_text())
        verify(config, os.environ.get("CLOUDFLARE_API_TOKEN"), os.environ.get("CLOUDFLARE_ACCOUNT_ID"))
    except RuntimeError as exc:
        print(f"Preflight blocked: {exc}", file=sys.stderr)
        return 1
    except Exception:
        print("Preflight blocked: invalid configuration or unexpected metadata", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
