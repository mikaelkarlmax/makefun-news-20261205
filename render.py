"""Render poster.html to entry.png (1024x1024) with Playwright (Python).
Run from the repo root:  /tmp/pw-venv/bin/python render.py [out.png]
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
out = sys.argv[1] if len(sys.argv) > 1 else str(root / "entry.png")

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1024, "height": 1024})
    page.goto("file://" + str(root / "poster.html"))
    page.wait_for_timeout(400)
    page.screenshot(path=out, type="png")
    browser.close()
print("wrote", out)
