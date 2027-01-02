"""Public lead-capture regressions: no external submissions or checkout mutations."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
ENDPOINT = "https://formspree.io/f/xojglvjj"


class FormParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.forms = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "form":
            self.current = {"attrs": attrs, "fields": {}}
            self.forms.append(self.current)
        elif self.current is not None and tag in {"input", "select", "textarea"} and attrs.get("name"):
            self.current["fields"][attrs["name"]] = attrs

    def handle_endtag(self, tag):
        if tag == "form":
            self.current = None


def get_lead_form(page, css_class):
    parser = FormParser()
    source = (ROOT / page).read_text(encoding="utf-8")
    parser.feed(source)
    form = next(f for f in parser.forms if css_class in f["attrs"].get("class", "").split())
    assert form["attrs"]["action"] == ENDPOINT
    assert form["attrs"]["method"] == "POST"
    assert form["attrs"]["data-formspree-form"] == "parts"
    assert 'src="formspree-config.js"' in source
    assert 'src="formspree.js?v=2027-01-02-1"' in source
    assert "data-formspree-status" in source
    return form["fields"]


def test_quick_form_preserves_existing_parts_routing_and_required_contact():
    fields = get_lead_form("index.html", "quick-parts-form")
    for name in ("Podatki vozila", "Iskani del", "Ime", "Email", "Soglasje"):
        assert "required" in fields[name], name
    assert fields["Email"]["type"] == "email"
    assert fields["VIN"]["pattern"] == "[A-HJ-NPR-Za-hj-npr-z0-9]{17}"
    assert "required" not in fields["VIN"]
    assert fields["Vrsta povpraševanja"]["value"] == "Dobava rezervnega dela"
    assert fields["Vir"]["value"] == "Domača stran – hitro povpraševanje"


def test_business_form_has_identifiable_company_contact_and_no_order_commitment():
    fields = get_lead_form("poslovne-stranke.html", "business-form")
    for name in ("Podjetje", "Ime", "Email", "Vrsta podjetja", "Sporočilo", "Soglasje"):
        assert "required" in fields[name], name
    assert fields["Email"]["type"] == "email"
    assert "required" not in fields["Telefon"]
    assert fields["Vrsta povpraševanja"]["value"] == "Poslovno povpraševanje – dobava"
    assert "Brez obveznosti" in (ROOT / "poslovne-stranke.html").read_text()


def test_lead_entry_points_and_indexing():
    for name in ("index.html", "trgovina.html", "avto-deli-povprasevanje.html"):
        assert 'href="poslovne-stranke.html"' in (ROOT / name).read_text()
    assert 'href="#hitro-povprasevanje"' in (ROOT / "index.html").read_text()
    assert 'href="avto-deli-povprasevanje.html#povprasevanje"' in (ROOT / "trgovina.html").read_text()
    assert "https://dzautotrade.si/poslovne-stranke.html" in (ROOT / "sitemap.xml").read_text()


def test_quick_vin_validation_and_reset():
    source = (ROOT / "quick-parts.js").read_text()
    setup = """
const assert = require('node:assert/strict');
const makeInput = () => ({
    value: '', required: false, error: '', handlers: {},
    setCustomValidity(message) { this.error = message; },
    addEventListener(event, handler) { this.handlers[event] = handler; }
});
const vin = makeInput(), vehicle = makeInput(), label = {textContent: ''};
const handlers = {};
const form = {
    querySelector(selector) {
        return {'#quick-vin':vin,'#quick-vehicle':vehicle,'[data-quick-vehicle-label]':label}[selector];
    },
    addEventListener(event, handler) { handlers[event] = handler; }
};
global.document = {querySelector: () => form};
global.window = {addEventListener: (event, handler) => handlers[event] = handler};
"""
    verification = """
assert.equal(vehicle.required,true);
assert.notEqual(vehicle.error,'');
vehicle.value = 'VW Golf 2018 1.6 TDI';
vehicle.handlers.input();
assert.equal(vehicle.error,'');
vehicle.value = '   ';
vehicle.handlers.input();
assert.notEqual(vehicle.error,'');
vin.value = 'wvwzzz1kz8w123456';
vin.handlers.input();
assert.equal(vin.value,'WVWZZZ1KZ8W123456');
assert.equal(vehicle.required,false);
assert.equal(vehicle.error,'');
vin.value = 'WVWZZZ1KZ8W12345I';
vin.handlers.input();
assert.equal(vehicle.required,true);
assert.notEqual(vehicle.error,'');
vin.value = 'WVWZZZ1KZ8W123456';
vin.handlers.change();
assert.equal(vehicle.required,false);
handlers.reset();
assert.equal(vehicle.required,true);
assert.equal(vehicle.error,'');
assert.equal(label.textContent,'(če nimate VIN)');
"""
    subprocess.run(["node", "-e", setup + source + verification], check=True)
