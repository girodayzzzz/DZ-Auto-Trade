import pytest
from tools import verify_cloudflare_deployment as preflight

CONFIG = {"name": preflight.WORKER, "keep_vars": True,
          "unsafe": {"metadata": {"keep_bindings": ["kv_namespace", "secret_text", "plain_text"]}},
          "kv_namespaces": [{"binding": "PRODUCTS_KV", "id": "expected"}]}
BINDINGS = [{"name": "PRODUCTS_KV", "type": "kv_namespace", "namespace_id": "expected"},
            {"name": "STRIPE_SECRET_KEY", "type": "secret_text"},
            {"name": "STRIPE_WEBHOOK_SECRET", "type": "secret_text"}]


def test_verify_only_expected_get_calls(monkeypatch, capsys):
    calls = []
    def fake_get(path, token, label):
        calls.append(path)
        assert token == "fake-token"
        if path.endswith("/verify"):
            return {"status": "active"}
        if path.endswith("/deployments"):
            return {"deployments": []}
        return {"bindings": BINDINGS}
    monkeypatch.setattr(preflight, "get", fake_get)
    preflight.verify(CONFIG, "fake-token", "a" * 32)
    assert len(calls) == 3
    assert "fake-token" not in capsys.readouterr().out


@pytest.mark.parametrize("bindings", [
    BINDINGS[1:],
    [dict(BINDINGS[0], namespace_id="different"), *BINDINGS[1:]],
    BINDINGS[:-1],
    BINDINGS + [{"name": "VEHICLES_DB", "type": "d1", "database_id": "unexpected"}],
])
def test_preflight_rejects_missing_or_unpreserved_bindings(bindings):
    with pytest.raises(RuntimeError):
        preflight.match_bindings(CONFIG, bindings)


def test_invalid_credentials_do_not_call_api(monkeypatch):
    monkeypatch.setattr(preflight, "get", lambda *args: pytest.fail("API must not be called"))
    with pytest.raises(RuntimeError):
        preflight.verify(CONFIG, "", "bad")
