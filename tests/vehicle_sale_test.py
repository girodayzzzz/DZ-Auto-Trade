"""Owner inquiry regressions with local DOM and API doubles only."""
from pathlib import Path
import subprocess

from lead_inquiry_test import FormParser

ROOT = Path(__file__).resolve().parents[1]


def test_owner_pages_preserve_formspree_fields_and_links():
    for path in ('prodaja-avta.html', 'posredniska-prodaja.html'):
        source = (ROOT / path).read_text()
        parser = FormParser()
        parser.feed(source)
        form, = parser.forms
        fields = form['fields']
        assert form['attrs']['data-formspree-form'] == 'vehicle-sale'
        assert form['attrs']['action'] == 'https://formspree.io/f/mgoglogj'
        assert 'required' in fields['Ime'] and 'required' in fields['Soglasje']
        assert fields['Email']['type'] == 'email' and 'required' in fields['Email']
        assert fields['Telefon']['type'] == 'tel' and 'required' not in fields['Telefon']
        assert 'vehicle-sale.js?v=1' in source and 'partner-referral.js?v=1' in source
        assert 'pri vas' in source and 'za vsako vozilo posebej' in source.lower()
        assert '19 €' in source and '149 €' in source
        if path == 'prodaja-avta.html':
            assert form['attrs']['id'] == 'vehicle-sale-form'
            assert fields['_subject']['value'] == 'Oddaja vozila za prodajo'
            assert 'max' not in fields['Letnik'] and fields['Letnik']['min'] == '1900'
            assert 'required' in fields['Letnik']
            assert 'required' not in fields['VIN']
            assert 'required' not in fields['Pričakovana cena']
            assert 'required' not in fields['Kilometri']
            assert 'Servisna zgodovina' in fields and 'Želeni način prodaje' in fields
        else:
            assert 'id="povprasevanje"' in source and 'prodaja-avta.html#vehicle-sale-form' in source
            assert fields['_subject']['value'] == 'Povpraševanje za posredniško prodajo vozila'
    for path in ('index.html', 'avto-trznica.html'):
        source = (ROOT / path).read_text()
        assert 'href="prodaja-avta.html" class="btn-' in source
        assert 'Prodajte svoj avto' in source


def test_contact_options_and_rolling_year():
    subprocess.run(['node', '--input-type=module', '-e', r"""
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source = readFileSync('vehicle-sale.js','utf8');
const field = () => ({
  value:'', events:{}, addEventListener(name,fn){this.events[name]=fn;},
  setCustomValidity(message){this.error=message;}
});
for (const hasYear of [true,false]) {
  const email=field(), phone=field(), year=hasYear ? field() : null;
  const form={...field(),querySelector:selector=>({'#email':email,'#phone':phone,'#year':year})[selector]};
  const window=field();
  let current=2027;
  vm.runInNewContext(source, {
    document:{querySelector:()=>form}, window, queueMicrotask,
    Date:class { getFullYear(){return current;} }
  });
  assert.equal(email.required,true);
  assert.ok(email.error);
  if (year) assert.equal(year.max,'2027');
  phone.value='  '; phone.events.input();
  assert.ok(email.error);
  phone.value='123'; phone.events.input();
  assert.ok(phone.error);
  phone.value='+386 (0)70 000 000'; phone.events.input();
  assert.equal(email.required,false);
  assert.equal(phone.error,'');
  assert.equal(email.error,'');
  phone.value=''; email.value='test@example.invalid'; email.events.input();
  assert.equal(email.required,true);
  assert.equal(email.error,'');
  phone.value='070 000 000'; phone.events.change();
  form.events.reset();
  phone.value=email.value='';
  await Promise.resolve();
  assert.equal(email.required,true);
  assert.ok(email.error);
  current=2028;
  window.events.pageshow();
  if (year) assert.equal(year.max,'2028');
}
"""], cwd=ROOT, check=True)


def test_market_distinguishes_empty_inventory_no_matches_and_failure():
    subprocess.run(['node', '--input-type=module', '-e', r"""
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('vehicle-market.js','utf8');
async function market(data,ok=true) {
  const nodes=Object.fromEntries(['tools','title','summary','search','fuel','sort','list'].map(k=>[k,{
    value:'',innerHTML:'',addEventListener(key,fn){this[key]=fn;}
  }]));
  vm.runInNewContext(source,{
    document:{querySelector:s=>nodes[s.replace('[data-market-', '').replace(']', '')]},
    fetch:async url=>{assert.equal(url,'/api/vehicles');return {ok,json:async()=>data};},
  });
  await new Promise(resolve=>setImmediate(resolve));
  return nodes;
}
const empty=await market({vehicles:[]});
assert.equal(empty.tools.hidden,true);
assert.match(empty.title.textContent,/ni vozil/);
for (const failure of [await market({},false), await market({})]) {
  assert.equal(failure.tools.hidden,true);
  assert.match(failure.title.textContent,/ni mogoče naložiti/);
}
const page=await market({vehicles:[
  {id:'v1',make:'BMW',model:'320d',fuel:'Dizel',priceCents:1200000,description:'<b>test</b>'},
  {id:'v2',make:'Audi',model:'A3',fuel:'Bencin',priceCents:900000}
]});
assert.equal(page.tools.hidden,false);
assert.ok(page.list.innerHTML.includes('kontakt.html?vozilo=v1'));
assert.ok(!page.list.innerHTML.includes('<b>test</b>'));
page.sort.value='priceAsc'; page.sort.change();
assert.ok(page.list.innerHTML.indexOf('Audi') < page.list.innerHTML.indexOf('BMW'));
page.search.value='missing'; page.search.input();
assert.match(page.title.textContent,/Nobeno vozilo/);
assert.equal(page.tools.hidden,false);
assert.equal(page.list.innerHTML,'');
page.search.value=''; page.search.input();
page.fuel.value='Dizel'; page.fuel.change();
assert.ok(!page.list.innerHTML.includes('Audi'));
assert.ok(page.list.innerHTML.includes('BMW'));
"""], cwd=ROOT, check=True)
