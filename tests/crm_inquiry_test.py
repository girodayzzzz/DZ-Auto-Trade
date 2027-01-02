"""Exercise the actual CRM editor listeners with synthetic data and no network."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def test_crm_paste_is_local_and_reviewable():
    page = (ROOT / "admin-panel.html").read_text(encoding="utf-8")
    assert '<textarea data-crm-paste ' in page
    assert 'type="button" data-crm-parse' in page
    subprocess.run(["node", "-e", r"""
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync('crm-admin.js', 'utf8');
const noop = () => {};
const control = (maxLength = 200) => ({
  value:'', maxLength, add:noop, focus:noop, append:noop, replaceChildren:noop,
  addEventListener(event, callback) { this[event] = callback; },
});
const controls = new Map();
const get = key => {
  if (!controls.has(key)) controls.set(key, control());
  return controls.get(key);
};
const fields = Object.fromEntries(Object.entries({
  customer:200, email:254, phone:80, vehicle:200, vin:40, part:2000, source:200, notes:4000,
  supplier:200, status:0, purchase_cents:0, other_cents:0, sale_cents:0,
}).map(([name, limit]) => [name, control(limit)]));
const panel = { querySelector:selector => get(selector.slice(10,-1)), querySelectorAll:()=>[] };
const form = get('form');
Object.assign(form, {elements:fields, reset:noop, scrollIntoView:noop, querySelectorAll:()=>[]});
get('filters').elements = {status:control(), q:control()};
const calls = [];
const window = {addEventListener:(event, fn) => {window[event]=fn;}};
vm.runInNewContext(source, {
  document:{querySelector:()=>panel, createElement:()=>control()}, window, Option:function(){},
  confirm:()=>true,
  fetch:async (url, opts) => {
    calls.push([url, JSON.parse(opts.body)]);
    return {ok:true, json:async()=>({cases:[], total:0, summary:{month:'2027-01'}})};
  },
});
const paste = text => { get('paste').value=text; get('parse').click(); };
const submit = () => form.submit({preventDefault:noop});
const value = key => fields[key].value;
(async () => {
  await new Promise(resolve=>setImmediate(resolve));
  get('new').click();
  paste(['**New form submission on Avto Deli Povpraševanje**', '**Ime**','Testna stranka',
    'Email','[test@example.org](mailto:test@example.org)', 'Telefon','[+386 00 000 000](tel:+38600000000)',
    'Znamka','Škoda','Model','Fabia','Letnik','2021','Motor','1.0 TSI','VIN','abc12345678901234',
    'Vrsta dela','Nov rezervni del','Kategorija dela','Zavore','Iskani del','2 diska',
    'Kataloška številka','Sporočilo','Spredaj','<b>TEST</b>','Soglasje','Da',
    'Vrsta povpraševanja','Dobava rezervnega dela','Submitted 12:32','[Mark as spam]'].join('\r\n\r\n'));
  assert.equal(value('customer'),'Testna stranka');
  assert.equal(value('email'),'test@example.org');
  assert.equal(value('phone'),'+386 00 000 000');
  assert.equal(value('vehicle'),'Škoda Fabia 2021 1.0 TSI');
  assert.equal(value('vin'),'ABC12345678901234');
  assert.equal(value('part'),'2 diska');
  assert.equal(value('notes'),'Vrsta dela: Nov rezervni del\nKategorija dela: Zavore\nSporočilo: Spredaj\n<b>TEST</b>');
  assert.equal(value('source'),'Formspree');
  assert.equal(get('paste').value,'');
  assert.equal(calls.length,1);
  fields.part.value='2 diska, popravljeno';
  await submit();
  const [url, body] = calls[1];
  assert.equal(url,'/api/admin/crm/cases');
  assert.equal(body.part,'2 diska, popravljeno');
  assert.equal(body.sale_cents,null);
  assert.equal(body.status,'new');
  assert.deepEqual(Object.keys(body).sort(),Object.keys(fields).sort());
  assert.doesNotMatch(JSON.stringify(body),/Submitted|Mark as spam|Soglasje|mailto:/);

  get('new').click();
  paste('Ime: Test\nE-pošta: napačna\nPodatki vozila: Golf, 2019\nIskani del: Luč\nVIN: ABC\nKataloška številka: A-123');
  assert.equal(value('vehicle'),'Golf, 2019');
  assert.equal(value('notes'),'Kataloška številka: A-123');
  assert.equal(value('vin'),'');
  assert.equal(value('email'),'');
  assert.match(get('import-message').textContent,/Preverite e-pošto.*Preverite VIN/);
  window.pagehide();
  assert.equal(get('paste').value,'');
  get('new').click();
  const beforeImport = calls.length;
  paste(['Ime','Test','Iskani del','Luč','Sporočilo','Prosim za ponudbo',
    'Partnerska koda','P010','Način oddaje','partner za stranko','Vir kode','ročni vnos',
    'ID povpraševanja','00000000-0000-4000-8000-000000000001','Potrditev dovoljenja','Da'].join('\n'));
  assert.equal(value('part'),'Luč');
  assert.equal(value('notes'),'Sporočilo: Prosim za ponudbo\nNepotrjeno priporočilo: P010 · ID: 00000000-0000-4000-8000-000000000001');
  assert.match(get('import-message').textContent,/Preverite partnersko kodo/);
  assert.equal(value('source'),'Formspree');
  assert.equal(calls.length,beforeImport);
  get('new').click();
  for (const text of ['Ime: Test\nPrevzem: Celje', 'Iskani del: Luč', 'Ime: Test\nIskani del: Luč\nIme: Druga stranka',
    'Ime: Test\nIskani del: Luč\nVrsta povpraševanja: Prevoz', 'Ime: Test\nIskani del: '+ 'x'.repeat(2001)]) {
    paste(text);
    assert.equal(value('customer'),'');
    assert.equal(value('part'),'');
    assert.ok(get('import-message').textContent);
  }
  fields.customer.value='Ročni vnos';
  paste('Ime: Test\nIskani del: Luč');
  assert.equal(value('customer'),'Ročni vnos');
  assert.equal(value('part'),'');
  fields.part.value='Ročno';
  const before = calls.length;
  await submit();
  assert.equal(calls.length,before);
  get('cancel').click();
  assert.equal(get('paste').value,'');
  assert.equal(get('import-message').textContent,'');
})().catch(err=>{console.error(err); process.exitCode=1;});
"""], cwd=ROOT, check=True)
