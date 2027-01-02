"""Public referral checks. No external network or payment calls."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
PAGES = (
    "index", "trgovina", "avto-trznica", "avto-deli-povprasevanje", "product",
    "kontakt", "poslovne-stranke", "prodaja-avta", "iscem-vozilo", "posredniska-prodaja",
)


def test_referral_assets_are_scoped_to_public_sales_and_inquiry_pages():
    pages = [ROOT / (p + ".html") for p in PAGES]
    products = list((ROOT / "izdelki").glob("izdelek-*.html"))
    assert products
    for p in pages + products:
        html = p.read_text(encoding="utf-8")
        assert html.count('src="partner-referral.js?v=1"') == 1, p
        assert html.count('href="partner-referral.css?v=1"') == 1, p
        assert 'name="referrer" content="strict-origin"' in html
        assert '?ref=' not in html
    for p in ROOT.glob("*.html"):
        if p not in pages:
            assert "partner-referral.js" not in p.read_text(encoding="utf-8")
    assert "ref=" not in (ROOT / "sitemap.xml").read_text(encoding="utf-8")


def test_pages_validator_limits_input_and_returns_only_public_status():
    subprocess.run(["node", "--input-type=module", "-e", r"""
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync('functions/partner-referral/validate.js', 'utf8');
const load = s => import('data:text/javascript;base64,' + Buffer.from(s).toString('base64'));
const {onRequest} = await load(source);
const origin = 'https://dzautotrade.si';
async function submit(body, expected, code, options = {}, handler = onRequest) {
  const request = new Request((options.host || origin) + '/partner-referral/validate', {
    method: options.method || 'POST',
    headers: {Origin: options.origin ?? origin, 'Content-Type': options.type || 'application/json'},
    body, duplex:'half',
  });
  const result = await handler({request});
  assert.equal(result.status, expected);
  assert.equal(result.headers.get('cache-control'), 'no-store');
  assert.equal(result.headers.get('access-control-allow-origin'), null);
  assert.deepEqual(await result.json(), code ? {valid:true, code} : {valid:false});
}
const send = code => JSON.stringify({code});
for (let i=1;i<=10;i++) {
  const code='P'+String(i).padStart(3,'0');
  await submit(send(code), 200, code);
}
await submit(send('  p001 '),200,'P001');
const www='https://www.dzautotrade.si';
await submit(send('P010'),200,'P010',{origin:www,host:www});
for (const code of ['K001','P000','P011','P01','P001!', 'Ｐ００１','P001,P002', '']) {
  await submit(send(code),200);
}
for (const body of [null,'{', 'null', send(1), send(['P001']), '{"code":"P001","vin":"test"}']) {
  await submit(body,400);
}
await submit(null,405,null,{method:'GET'});
await submit(send('P001'),415,null,{type:'text/plain'});
for (const other of ['','null','https://example.org','https://dzautotrade.si.example.org',www]) {
  await submit(send('P001'),403,null,{origin:other});
}
await submit('x'.repeat(97),413);
await submit(new ReadableStream({start(controller){
  controller.enqueue(new Uint8Array(80)); controller.enqueue(new Uint8Array(17)); controller.close();
}}),413);
const disabled = await load(source.replace("'P001',", ''));
await submit(send('P001'),200,null,{},disabled.onRequest);
"""], cwd=ROOT, check=True)


def test_formspree_hook_keeps_ordinary_forms_and_rejects_failed_checks():
    subprocess.run(["node", "--input-type=module", "-e", r"""
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const calls = [];
const status = {dataset:{}, setAttribute(){}};
const button = {textContent:'Pošlji', setAttribute(){}, removeAttribute(){}};
const form = {
  dataset:{formspreeForm:'parts'},
  querySelector: key => key === '[data-formspree-status]' ? status : button,
  addEventListener(name,fn){ this[name]=fn; },
  setAttribute(){}, removeAttribute(){}, checkValidity(){ return true; }, reset(){},
};
const endpoint = 'https://formspree.io/f/test';
class Data { constructor(f){assert.equal(f,form);} }
vm.runInNewContext(readFileSync('formspree.js','utf8'), {
  document:{querySelectorAll:()=>[form]}, window:{FORMSPREE_ENDPOINTS:{parts:endpoint}},
  FormData:Data, fetch: async (url, opts) => {calls.push([url,opts]);return Response.json({});},
});
const send = () => form.submit({preventDefault(){}});
await send();
assert.equal(calls.length,1);
assert.ok(calls[0][1].body instanceof Data);
form.preparePartnerReferral = async () => { throw new Error('Neveljavna koda'); };
await send();
assert.equal(calls.length,1);
assert.match(status.textContent,/Neveljavna koda/);
assert.equal(form.dataset.submitting,'false');
const payload = new FormData();
payload.set('Partnerska koda','P010');
form.preparePartnerReferral = async () => payload;
await Promise.all([send(),send()]);
assert.equal(calls.length,2);
assert.equal(calls[1][0],endpoint);
assert.equal(calls[1][1].body,payload);
assert.equal(button.textContent,'Pošlji');
"""], cwd=ROOT, check=True)
