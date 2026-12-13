"""Execute the storefront alias filter without any network or storage writes."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def test_legacy_aliases_keep_cart_records_and_hide_only_equivalent_listing():
    source = (ROOT / "scripts.js").read_text()
    start = source.index("const LEGACY_STOREFRONT_ALIASES")
    end = source.index("let currentCategories", start)
    code = source[start:end] + """
const assert = require('node:assert/strict');
const canonical = {sku:'DZ-CP01',name:'CarPro Iron.X 500ml',brand:'CarPro',category:'cistila',price:'13,69 €',checkoutAmount:1369,stockStatus:'supplier',checkoutEnabled:true,cartEnabled:true};
const legacy = {...canonical,sku:'2026-01',checkoutEnabled:false};
const other = {...canonical,sku:'OTHER'};
const products = [legacy,canonical,other];
assert.deepEqual(selectStorefrontProducts(products).map(p=>p.sku), ['DZ-CP01','OTHER']);
assert.equal(products.length,3);
assert.equal(selectStorefrontProducts([legacy]).length,1);
for (const key of ['name','price','checkoutAmount','shippingAmount','stockStatus','brand','category','partNumber']) {
    assert.equal(selectStorefrontProducts([legacy,{...canonical,[key]:'different'}]).length,2,key);
}
assert.equal(selectStorefrontProducts([legacy,{...canonical,checkoutEnabled:false}]).length,2);
"""
    subprocess.run(["node", "-e", code], check=True)
    assert "const getCartProduct = (sku) => currentProducts.find" in source
    assert "const product = currentProducts.find((item) => item.sku === sku)" in source
    assert "const filtered = storefrontProducts.filter" in source
    assert "https://dzautotrade.si${createProductUrl(product)}" in source
