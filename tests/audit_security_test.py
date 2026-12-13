from pathlib import Path
import subprocess
ROOT = Path(__file__).resolve().parents[1]


def test_private_portals_suppress_referrer():
    for name in ("admin-panel.html", "dz-app.html", "android-app.html"):
        assert 'name="referrer" content="no-referrer"' in (ROOT / name).read_text()


def test_team_cache_scope_and_fetch_allowlist():
    code = (ROOT / "team-sw.js").read_text()
    code += """
const assert = require('node:assert/strict');
let deleted = [];
const events = {};
global.self = {location:{origin:'https://dzautotrade.si'},addEventListener:(name,handler)=>events[name]=handler};
"""
    # Register globals before executing the worker.
    split = code.index("const assert")
    setup = code[split:]
    verify = """
global.caches = {keys:async()=>['dz-team-shell-v3','dz-team-shell-v4','other-storefront-cache'],delete:async k=>deleted.push(k)};
(async()=>{
  let wait;
  events.activate({waitUntil:p=>wait=p});
  await wait;
  assert.deepEqual(deleted,['dz-team-shell-v3']);
  for(const url of ['https://dzautotrade.si/api/admin/orders','https://dzautotrade.si/dz-app.html','https://elsewhere.example/team.css','https://dzautotrade.si/team.css?a=1']){
    let intercepted=false;
    events.fetch({request:{url,method:'GET'},respondWith:()=>intercepted=true});
    assert.equal(intercepted,false,url);
  }
  global.fetch=async()=>new Response('ok');
  let result;
  events.fetch({request:{url:'https://dzautotrade.si/team.css',method:'GET'},respondWith:p=>result=p});
  assert.equal(await (await result).text(),'ok');
})().catch(e=>{console.error(e);process.exitCode=1;});
"""
    subprocess.run(["node", "-e", setup + code[:split] + verify], check=True)


def test_catalog_auditor_only_reports_counts():
    from tools.audit_public_catalog import counts
    report = counts([{"supplierPrice": "secret-value", "purchaseUrl": "private-url"}, {}])
    assert report["supplierPrice"] == report["purchaseUrl"] == 1
    assert "secret-value" not in str(report)
