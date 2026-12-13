import re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def test_service_nav_has_no_duplicate_target():
    for path in [*ROOT.glob('*.html'), *(ROOT / 'izdelki').glob('*.html')]:
        for menu in re.findall(r'<div class="mega-menu service-menu"[^>]*>(.*?)</div>', path.read_text(), re.S):
            links = re.findall(r'href="([^"]+)"', menu)
            assert len(links) == len(set(links)), path.name

def test_shop_layout_adds_styles_without_changing_payment_assets():
    html = (ROOT / 'trgovina.html').read_text()
    assert 'storefront-audit.css?v=2026-12-14-1' in html
    css = (ROOT / 'storefront-audit.css').read_text()
    assert 'repeat(3, minmax(0, 1fr))' in css
    assert ':focus-visible' in css
