"""Phone menu check: open, use and close the mobile menu at phone width.

Usage: python tests/phone_menu_test.py <base-url> [--shots <dir>] [--tag <name>]
  e.g. python tests/phone_menu_test.py http://localhost:4173
       python tests/phone_menu_test.py https://lotron-electrical.onrender.com --shots out --tag live

Exits 0 when every check passes, 1 otherwise. Headless; submits no form.

Why it exists: the nav bar carries `backdrop-filter`, which makes it the containing block for
any `position: fixed` child. The open menu panel was `fixed; top: 72; bottom: 0`, so it was
sized against the 72px nav instead of the screen: a zero-height panel whose links spilled
over the page with no background behind them. Nothing opened the menu at phone width before,
so that was never seen. Check 2 below is the one that goes red on that code.
"""
import argparse
import os
import sys

from playwright.sync_api import sync_playwright

PHONE = {"width": 390, "height": 844}
LINKS = [
    ("Home", "/"),
    ("Services", "/services"),
    ("Portfolio", "/portfolio"),
    ("Dr Downlight", "/dr-downlight"),
    ("Contact", "/contact"),
    ("Get a Quote", "/contact"),
]

results = []


def check(name, ok, detail=""):
    results.append((name, ok, detail))
    print(f"{'PASS' if ok else 'FAIL'} {name}{' : ' + detail if detail else ''}")


def panel(page):
    # The links container is the nav's second child of its inner wrapper.
    return page.locator("nav > div > div").first


def open_menu(page):
    page.locator('nav button[aria-label="Menu"]').click()
    page.wait_for_timeout(400)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("base")
    ap.add_argument("--shots")
    ap.add_argument("--tag", default="run")
    a = ap.parse_args()
    base = a.base.rstrip("/")

    with sync_playwright() as p:
        b = p.chromium.launch(headless=True)
        ctx = b.new_context(viewport=PHONE, device_scale_factor=2, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        page.goto(base + "/services", wait_until="networkidle")
        burger = page.locator('nav button[aria-label="Menu"]')

        # 1. Closed state: burger visible, links hidden.
        check("closed: menu button visible", burger.is_visible())
        check("closed: links hidden", not page.get_by_role("link", name="Portfolio").first.is_visible())

        open_menu(page)
        if a.shots:
            os.makedirs(a.shots, exist_ok=True)
            page.screenshot(path=os.path.join(a.shots, f"menu-open-{a.tag}.png"))

        # 2. Open state: the panel is an opaque sheet covering the screen below the bar.
        box = panel(page).bounding_box() or {"y": 0, "height": 0}
        bottom = box["y"] + box["height"]
        check("open: panel covers screen below the bar",
              box["y"] <= 72.5 and bottom >= PHONE["height"] - 1,
              f"panel y={box['y']:.0f} h={box['height']:.0f}")
        bg = panel(page).evaluate("e => getComputedStyle(e).backgroundColor")
        check("open: panel background opaque", bg not in ("rgba(0, 0, 0, 0)", "transparent"), bg)

        # 3. Every link is inside the panel, on screen, and is the element a tap actually hits.
        for label, _ in LINKS:
            el = panel(page).get_by_role("link", name=label, exact=True)
            r = el.bounding_box()
            if not r:
                check(f"open: '{label}' visible", False, "no box")
                continue
            inside = r["y"] >= box["y"] and r["y"] + r["height"] <= bottom
            on_screen = r["y"] + r["height"] <= PHONE["height"]
            hit = page.evaluate(
                "([x,y,l]) => { const e = document.elementFromPoint(x,y); const a = e && e.closest('a'); return !!a && a.textContent.trim() === l }",
                [r["x"] + r["width"] / 2, r["y"] + r["height"] / 2, label],
            )
            check(f"open: '{label}' inside panel, on screen, tappable", inside and on_screen and hit,
                  f"y={r['y']:.0f} h={r['height']:.0f} hit={hit}")

        # 4. Page behind does not scroll while the menu is open.
        page.mouse.wheel(0, 600)
        page.wait_for_timeout(300)
        check("open: page behind does not scroll", page.evaluate("window.scrollY") == 0,
              f"scrollY={page.evaluate('window.scrollY')}")

        # 5. Close via the button.
        burger.click()
        page.wait_for_timeout(400)
        check("close: button closes menu", not page.get_by_role("link", name="Portfolio").first.is_visible())
        check("close: button reports aria-expanded false",
              burger.get_attribute("aria-expanded") == "false", str(burger.get_attribute("aria-expanded")))

        # 6. Close via Escape (keyboard / Android back maps to history; Escape covers keyboards).
        open_menu(page)
        page.keyboard.press("Escape")
        page.wait_for_timeout(400)
        check("close: Escape closes menu", not page.get_by_role("link", name="Portfolio").first.is_visible())

        # 6b. Back gesture: open the menu, go back; the previous page must not show it open.
        # In-app navigation (footer link), so back stays inside the single-page app the way a
        # visitor's back swipe does; a fresh page load would reset the menu and hide the fault.
        page.goto(base + "/services", wait_until="networkidle")
        page.locator('footer a[href="/portfolio"]').first.click()
        page.wait_for_timeout(500)
        open_menu(page)
        page.go_back(wait_until="networkidle")
        page.wait_for_timeout(500)
        check("close: back gesture leaves menu closed",
              page.evaluate("location.pathname") == "/services"
              and not page.get_by_role("link", name="Portfolio").first.is_visible(),
              page.evaluate("location.pathname"))
        # Forward again to the page the menu was opened on: it must stay closed, not reappear.
        page.go_forward(wait_until="networkidle")
        page.wait_for_timeout(500)
        check("close: forward to the page it was opened on keeps it closed",
              page.evaluate("location.pathname") == "/portfolio"
              and not page.get_by_role("link", name="Portfolio").first.is_visible(),
              page.evaluate("location.pathname"))

        # 6c. Logo tap closes the menu, also on the page it already points at.
        page.goto(base + "/", wait_until="networkidle")
        open_menu(page)
        page.locator("nav a").first.click()
        page.wait_for_timeout(400)
        check("close: logo tap closes menu", not page.get_by_role("link", name="Portfolio").first.is_visible())

        # 6d. Rotating to desktop width while open closes it (the burger is hidden there).
        page.goto(base + "/services", wait_until="networkidle")
        open_menu(page)
        page.set_viewport_size({"width": 1024, "height": 768})
        page.wait_for_timeout(400)
        still_open = page.evaluate("getComputedStyle(document.querySelector('nav > div > div')).position") == "fixed"
        page.set_viewport_size(PHONE)
        page.wait_for_timeout(400)
        check("close: widening past the phone breakpoint closes menu",
              not still_open and page.evaluate("document.body.style.overflow") != "hidden",
              f"still_open={still_open}")

        # 7. Every link navigates to its page and closes the menu.
        for label, path in LINKS:
            page.goto(base + "/services", wait_until="networkidle")
            open_menu(page)
            panel(page).get_by_role("link", name=label, exact=True).click()
            page.wait_for_timeout(700)
            landed = page.evaluate("location.pathname")
            closed = not page.get_by_role("link", name="Portfolio").first.is_visible()
            check(f"link '{label}' -> {path} and menu closes", landed == path and closed,
                  f"landed={landed} closed={closed}")

        if a.shots:
            page.goto(base + "/services", wait_until="networkidle")
            page.screenshot(path=os.path.join(a.shots, f"menu-closed-{a.tag}.png"))
        b.close()

    failed = [r for r in results if not r[1]]
    print(f"PHONE MENU: {'PASS' if not failed else 'FAIL'} {len(results) - len(failed)} of {len(results)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
