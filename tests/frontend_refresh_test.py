"""Regression checks for the public storefront cleanup and local fallback."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LEGACY_PAGES = {"prevozi-transport.html", "transport-povprasevanje.html"}


def test_retired_services_are_not_linked():
    for page in [*ROOT.glob("*.html"), *(ROOT / "izdelki").rglob("*.html")]:
        source = page.read_text()
        assert not re.search(r'href="(?:[^"]*/)?(?:prevozi-transport|transport-povprasevanje)\.html"', source), page
        assert "data-transport-form" not in source, page
        if page.name in LEGACY_PAGES:
            assert 'name="robots" content="noindex, follow"' in source
            assert 'url=storitve.html' in source
            assert "<form" not in source
    sitemap = (ROOT / "sitemap.xml").read_text()
    for page in LEGACY_PAGES:
        assert page not in sitemap
        assert f'/{page}  /storitve.html  301' in (ROOT / "_redirects").read_text()
        assert page not in (ROOT / "tools/site_footer.py").read_text()
        assert page not in (ROOT / "product.html").read_text()


def test_browser_catalog_matches_canonical_catalog():
    canonical = json.loads((ROOT / "products.json").read_text())["products"]
    source = (ROOT / "products.js").read_text()
    match = re.fullmatch(r"\s*window\.products\s*=\s*(\[.*\]);\s*", source, re.S)
    assert match
    assert json.loads(match.group(1)) == canonical
    assert len({p["sku"] for p in canonical}) == len(canonical)
    product = next(p for p in canonical if p["sku"] == "DZ-CP035")
    assert product["stockStatus"] == "out_of_stock"
    assert product["availability"] == "Ni na zalogi"
    assert product["checkoutEnabled"] is False
    assert product["cartEnabled"] is False
    assert product["catalogSuspended"] is True


def test_deploy_is_manual_and_migrations_are_never_run():
    source = (ROOT / ".github/workflows/deploy-worker.yml").read_text()
    assert "d1 migrations apply" not in source
    assert "default: false" in source
    preflight = source.split("\n  preflight:\n", 1)[1].split("\n  deploy:\n", 1)[0]
    assert "github.event_name == 'workflow_dispatch' && (inputs.verify_cloudflare || inputs.deploy_worker)" in preflight
    assert "github.event_name == 'pull_request'" not in preflight
    deploy = source.split("\n  deploy:\n", 1)[1]
    assert "github.event_name == 'workflow_dispatch' && github.ref == 'refs/heads/main' && inputs.deploy_worker && inputs.deployment_confirmation == 'DEPLOY dz-auto-trade-products'" in deploy
    assert "needs: [test-and-deploy, preflight]" in deploy
    assert "github.event_name == 'push'" not in deploy
