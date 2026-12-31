"""Run the storefront with a local catalog and in-memory cart, never a live checkout."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def run_storefront_test(test):
    harness = """
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync('scripts.js', 'utf8');
const noop = () => {};
const canonical = {
  sku: 'DZ-CP04', name: 'Gyeon Q2M Iron Redifined 500ml', brand: 'Gyeon',
  category: 'cistila', price: '13,99 €', regularPrice: '14,97 €',
  checkoutAmount: 1399, shippingAmount: null, stockStatus: 'supplier',
  checkoutEnabled: true, cartEnabled: true,
};
const legacy = {...canonical, sku: '2026-04', name: 'Gyeon Q2M Iron Redefined 500ml', checkoutEnabled: false};
function storefront(products, search = '', fields = {}) {
  const saved = new Map();
  const context = vm.createContext({
    console, URL, URLSearchParams, products,
    window: {products: [canonical], addEventListener: noop, location: {search, hostname: 'dzautotrade.si'}},
    document: {
      readyState: 'loading', baseURI: 'https://dzautotrade.si/', addEventListener: noop, querySelectorAll: () => [],
      querySelector: selector => fields[selector] ?? null,
    },
    localStorage: {getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value)},
    fetch: async () => ({ok: true, json: async () => ({products})}),
  });
  vm.runInContext(source, context);
  return code => vm.runInContext(code, context);
}
(async () => {
""" + test + """
})().catch(err => { console.error(err); process.exitCode = 1; });
"""
    subprocess.run(["node", "-e", harness], check=True, cwd=ROOT)


def test_gyeon_listing_and_saved_cart_use_only_the_equivalent_purchasable_sku():
    run_storefront_test("""
const run = storefront([legacy, canonical]);
await run('loadProducts()');
assert.equal(run('currentProducts.length'), 2);
assert.equal(run('storefrontProducts.length'), 1);
assert.equal(run('storefrontProducts[0].name'), legacy.name);
assert.equal(run('createProductUrl(storefrontProducts[0])'), '/izdelki/izdelek-gyeon-q2m-iron-redifined-500ml.html');
assert.equal(run("resolveStorefrontSku('2026-04')"), 'DZ-CP04');
assert.equal(run("isCheckoutReady(getCartProduct('2026-04'))"), false);
run("saveCart([{sku: '2026-04', quantity: 2}, {sku: 'DZ-CP04', quantity: 1}])");
assert.equal(run('getCartSummary().subtotalCents'), 4197);
assert.equal(run('JSON.stringify(createCartCheckoutPayload(getCartSummary()))'),
  '{"type":"cart","items":[{"sku":"DZ-CP04","quantity":3}]}');
assert.equal(run('JSON.parse(localStorage.getItem(CART_STORAGE_KEY)).length'), 1);
assert.equal(run("normalizeCart([{sku:'2026-04',quantity:9},{sku:'DZ-CP04',quantity:2}]).cart[0].quantity"), 10);
""")


def test_different_or_unavailable_products_are_not_substituted():
    run_storefront_test("""
for (const change of [
  {name: 'Gyeon Q2M Iron Redifined 1L'}, {brand: 'Other'}, {category: 'orodja'},
  {price: '14,99 €'}, {regularPrice: '24,99 €'}, {checkoutAmount: 1499}, {shippingAmount: 800},
  {stockStatus: 'out_of_stock'}, {availability: 'Ni dobavljivo'}, {checkoutEnabled: false}, {cartEnabled: false},
]) {
  const run = storefront([legacy, {...canonical, ...change}]);
  await run('loadProducts()');
  assert.equal(run('storefrontProducts.length'), 2, JSON.stringify(change));
  assert.equal(run("resolveStorefrontSku('2026-04')"), '2026-04');
  assert.equal(run("normalizeCart([{sku:'2026-04', quantity:1}]).cart.length"), 0);
}
const onlyOld = storefront([legacy]);
await onlyOld('loadProducts()');
assert.equal(onlyOld('isCheckoutReady(storefrontProducts[0])'), false);
""")


def test_product_inquiries_preserve_part_names_and_use_the_correct_form():
    run_storefront_test("""
const run = storefront([canonical]);
const name = 'COTTON LED BMW E46 A+B & Škoda';
for (const category of ['novi-avto-deli', 'rabljeni-avto-deli']) {
  const inquiry = run('createProductInquiry(' + JSON.stringify({category, name, sku:'DZ-N06'}) + ')');
  const url = new URL(inquiry.url, 'https://dzautotrade.si/');
  assert.equal(url.pathname, '/avto-deli-povprasevanje.html');
  assert.equal(url.hash, '#povprasevanje');
  assert.match(inquiry.label, /VIN/);
  const fields = {
    '#povprasevanje form[data-formspree-form="parts"] #part': {value:''},
    '#part-number': {value:''}, '#vin': {value:''},
  };
  storefront([canonical], url.search, fields);
  assert.equal(Object.values(fields)[0].value, name + ' (šifra: DZ-N06)');
  assert.equal(fields['#part-number'].value, '');
  assert.equal(fields['#vin'].value, '');
  Object.values(fields)[0].value = 'Ročni vnos';
  storefront([canonical], url.search, fields);
  assert.equal(Object.values(fields)[0].value, 'Ročni vnos');
}
for (const [category, topic] of [
  ['cistila','Čistila in nega'], ['poliranje-in-zascita','Čistila in nega'],
  ['tehnicni-spreji','Čistila in nega'], ['orodja','Orodja'], ['vse-za-servis-vozila','Splošno vprašanje'],
]) {
  const inquiry = run('createProductInquiry({...products[0], category:"' + category + '"})');
  const url = new URL(inquiry.url, 'https://dzautotrade.si/');
  assert.equal(url.pathname, '/kontakt.html');
  assert.doesNotMatch(JSON.stringify(inquiry), /VIN/);
  const fields = {'#topic': {value:'', options:[{value:topic}]}, '#message': {value:''}};
  storefront([canonical], url.search, fields);
  assert.equal(fields['#topic'].value, topic);
  assert.match(fields['#message'].value, /DZ-CP04/);
}
""")
