#!/usr/bin/env python3
"""Audit the actual packaged preview over HTTP, with no deployment or external requests."""
import argparse
import functools
import json
import subprocess
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VIEWPORTS = [(320, 568), (390, 844), (768, 1024), (1180, 720),
             (1181, 720), (1280, 650), (1440, 900), (1920, 1080)]
BACKGROUNDS = {"light": "rgb(234, 236, 233)", "dark": "rgb(37, 39, 41)"}

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

def inspect(page, origin, scheme, lang, width):
    assert page.locator("html").get_attribute("lang") == lang
    assert page.locator("html").get_attribute("data-theme") == scheme
    assert page.locator("body").evaluate("e=>getComputedStyle(e).backgroundColor") == BACKGROUNDS[scheme]
    assert page.locator(".chapter").count() == 8
    assert page.locator(".studio-art img").evaluate("e=>e.complete && e.naturalWidth>0")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    expected = 64 if width <= 1180 else 68
    for fraction in (0, .25, .5, .75, 1, 0):
        page.evaluate("(f)=>scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*f,behavior:'instant'})", fraction)
        page.wait_for_timeout(100)
        box = page.locator("#site-header").bounding_box()
        assert box and abs(box["y"]) <= 1 and abs(box["height"]-expected) <= 1, box
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    result = page.evaluate("""() => {
        const ids = [...document.querySelectorAll('[id]')].map(e=>e.id);
        const duplicateIds = ids.filter((id,i)=>ids.indexOf(id)!==i);
        const brokenAnchors = [...document.querySelectorAll('a[href^="#"]')]
          .map(a=>a.getAttribute('href').slice(1)).filter(id=>id&&!document.getElementById(id));
        const missingImages = [...document.images].filter(e=>!e.complete||!e.naturalWidth).map(e=>e.src);
        return {duplicateIds:[...new Set(duplicateIds)],brokenAnchors:[...new Set(brokenAnchors)],missingImages};
    }""")
    assert not any(result.values()), result
    assert page.locator("#case-list").evaluate("e=>e.scrollHeight<=e.clientHeight+1"), "clipped case list"
    assert page.locator("#case-list button").count() == 6
    assert page.locator("#case-page").inner_text() == "1–6 / 19"
    if width <= 1180:
        page.locator("#menu-toggle").click()
        assert page.locator("#nav").is_visible()
        page.locator("#nav a").first.focus()
        page.keyboard.press("Escape")
        assert not page.locator("#nav").is_visible()
    else:
        assert page.locator("#nav").is_visible()
    return result

def audit(browser, origin, name, out):
    rows = []
    for width, height in VIEWPORTS:
        for scheme in ("light", "dark"):
            for lang in ("en", "tr"):
                context = browser.new_context(viewport={"width": width, "height": height},
                                              color_scheme=scheme, reduced_motion="no-preference")
                external, failed, errors = [], [], []
                def route_request(route):
                    u = urlsplit(route.request.url)
                    if u.scheme in ("http", "https") and (u.scheme+"://"+u.netloc) != origin:
                        external.append(route.request.url)
                        route.abort()
                    else:
                        route.continue_()
                context.route("**/*", route_request)
                page = context.new_page()
                page.on("pageerror", lambda err: errors.append(str(err)))
                page.on("response", lambda response: failed.append(f"{response.status} {response.url}") if response.status >= 400 else None)
                label = f"{name}-{width}x{height}-{scheme}-{lang}"
                row = {"case": label, "passed": False}
                try:
                    page.goto(origin+"/otpphone/research-explorer.html", wait_until="load")
                    if lang == "tr":
                        page.locator("#lang").select_option("tr")
                    inspect(page, origin, scheme, lang, width)
                    page.evaluate("scrollTo({top:0,behavior:'instant'})")
                    page.wait_for_timeout(150)
                    page.screenshot(path=str(out/(label+"-hero.png")), animations="disabled")
                    for section in ("#architecture", "#engineering", "#evidence"):
                        if page.locator(section).count():
                            page.locator(section).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                            page.wait_for_timeout(150)
                            page.screenshot(path=str(out/(label+"-"+section[1:]+".png")), animations="disabled")
                    other = "dark" if scheme == "light" else "light"
                    page.locator("#theme-toggle").click()
                    assert page.locator("html").get_attribute("data-theme") == other
                    page.reload(wait_until="load")
                    assert page.locator("html").get_attribute("data-theme") == other
                    assert page.locator("html").get_attribute("lang") == lang
                    page.locator("#theme-system").click()
                    assert page.locator("html").get_attribute("data-theme") == scheme
                    assert not external, external
                    assert not failed, failed
                    assert not errors, errors
                    row["passed"] = True
                except Exception as exc:
                    row["error"] = repr(exc)
                    try:
                        page.screenshot(path=str(out/(label+"-failure.png")), animations="disabled", timeout=5000)
                    except Exception:
                        pass
                finally:
                    row.update(external=external, failed_requests=failed, page_errors=errors)
                    rows.append(row)
                    context.close()
                    print(label, "PASS" if row["passed"] else row.get("error"), flush=True)
    return rows

def audit_overviews(browser, origin, name, out):
    rows = []
    for lang in ("es","it","pt","ru","zh","ja","ko","ar"):
        for width,height in ((320,568),(1440,900)):
            for scheme in ("light","dark"):
                context=browser.new_context(viewport={"width":width,"height":height},color_scheme=scheme)
                page=context.new_page()
                errors=[]
                page.on("pageerror",lambda err:errors.append(str(err)))
                label=f"{name}-overview-{width}x{height}-{scheme}-{lang}"
                row={"case":label,"passed":False}
                try:
                    page.goto(origin+"/otpphone/research-explorer.html?lang=en",wait_until="load")
                    page.locator("#lang").select_option(lang)
                    page.wait_for_function("(lang)=>document.documentElement.lang===lang",arg=lang)
                    assert page.locator("#lang").input_value()==lang
                    assert page.locator(".locale-chapter").count()==4
                    assert page.locator(".locale-scope a[href='?lang=en']").count()==1
                    assert page.locator(".locale-scope a[href='?lang=tr']").count()==1
                    assert page.locator("html").get_attribute("dir")==("rtl" if lang=="ar" else "ltr")
                    assert page.locator("html").get_attribute("data-theme")==scheme
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
                    assert abs(page.locator("#site-header").bounding_box()["height"]-(64 if width<=1180 else 68))<=1
                    page.screenshot(path=str(out/(label+"-hero.png")),animations="disabled")
                    page.locator("#theme-toggle").click()
                    assert page.locator("html").get_attribute("data-theme")==("dark" if scheme=="light" else "light")
                    page.locator("#lang").select_option("en")
                    page.wait_for_function("document.documentElement.lang==='en'")
                    assert page.locator(".chapter").count()==8
                    assert page.locator("#voice-validation").count()==1
                    assert not errors,errors
                    row["passed"]=True
                except Exception as exc:
                    row["error"]=repr(exc)
                finally:
                    row["page_errors"]=errors
                    rows.append(row)
                    context.close()
                    print(label,"PASS" if row["passed"] else row.get("error"),flush=True)
    return rows

def audit_german_beta(browser, origin, name, out):
    rows=[]
    for width,height in ((320,568),(1440,900)):
        for scheme in ("light","dark"):
            context=browser.new_context(viewport={"width":width,"height":height},color_scheme=scheme)
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            label=f"{name}-german-beta-{width}x{height}-{scheme}"
            row={"case":label,"passed":False}
            try:
                page.goto(origin+"/otpphone/research-explorer.html?lang=de",wait_until="load")
                assert page.locator("html").get_attribute("lang")=="de"
                assert page.locator(".chapter").count()==8
                assert page.locator(".locale-beta").count()==1
                assert page.locator("#case-detail").inner_text().find("Werbung und Endgerät")>=0
                assert page.locator("#build-parts-grid").inner_text().find("Entwicklungsplatine")>=0
                page.locator("#source-search").fill("Datenträgern")
                assert "Bereinigung von Datenträgern" in page.locator("#sources").inner_text()
                page.locator("#source-clear").click()
                page.locator("#vision-mode-1").click()
                assert "RED" in page.locator("#vision-phone-screen").inner_text()
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
                page.screenshot(path=str(out/(label+".png")),animations="disabled")
                page.locator("#lang").select_option("tr")
                assert page.locator("html").get_attribute("lang")=="tr"
                page.locator("#lang").select_option("en")
                assert page.locator("html").get_attribute("lang")=="en"
                assert not errors,errors
                row["passed"]=True
            except Exception as exc:
                row["error"]=repr(exc)
            finally:
                row["page_errors"]=errors
                rows.append(row)
                context.close()
                print(label,"PASS" if row["passed"] else row.get("error"),flush=True)
    return rows

def audit_french_beta(browser, origin, name, out):
    rows=[]
    for width,height in ((320,568),(1440,900)):
        for scheme in ("light","dark"):
            context=browser.new_context(viewport={"width":width,"height":height},color_scheme=scheme)
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            label=f"{name}-french-beta-{width}x{height}-{scheme}"
            row={"case":label,"passed":False}
            try:
                page.goto(origin+"/otpphone/research-explorer.html?lang=fr",wait_until="load")
                assert page.locator("html").get_attribute("lang")=="fr"
                assert page.locator(".chapter").count()==8
                assert page.locator(".locale-beta").count()==1
                assert page.locator("#case-detail").inner_text().find("Publicité et terminal")>=0
                assert page.locator("#build-parts-grid").inner_text().find("Carte de développement STM32H743")>=0
                page.locator("#source-search").fill("assainissement des supports")
                assert "assainissement des supports" in page.locator("#sources").inner_text()
                page.locator("#source-clear").click()
                page.locator("#vision-mode-1").click()
                assert "RED" in page.locator("#vision-phone-screen").inner_text()
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
                page.screenshot(path=str(out/(label+".png")),animations="disabled")
                page.locator("#lang").select_option("tr")
                assert page.locator("html").get_attribute("lang")=="tr"
                page.locator("#lang").select_option("en")
                assert page.locator("html").get_attribute("lang")=="en"
                assert not errors,errors
                row["passed"]=True
            except Exception as exc:
                row["error"]=repr(exc)
            finally:
                row["page_errors"]=errors
                rows.append(row)
                context.close()
                print(label,"PASS" if row["passed"] else row.get("error"),flush=True)
    return rows

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", choices=("chromium","firefox","webkit","all"), default="chromium")
    args = parser.parse_args()
    out = ROOT/"test-results"/"preview-audit"
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="otpphone-audit-") as temp:
        root = Path(temp)
        subprocess.run(["node", str(ROOT/"scripts/package-preview.mjs"), str(ROOT), str(root/"otpphone"), "local-audit"], check=True)
        for prohibited in ("AGENTS.md", "README.md", "docs", "tests", ".git", "scripts"):
            assert not (root/"otpphone"/prohibited).exists(), prohibited
        handler = functools.partial(QuietHandler, directory=str(root))
        server = ThreadingHTTPServer(("127.0.0.1",0), handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        origin = f"http://127.0.0.1:{server.server_port}"
        all_rows = []
        try:
            with sync_playwright() as p:
                for name in ("chromium","firefox","webkit") if args.browser == "all" else (args.browser,):
                    browser = getattr(p,name).launch(headless=True)
                    try:
                        all_rows.extend(audit(browser, origin, name, out))
                        all_rows.extend(audit_overviews(browser, origin, name, out))
                        all_rows.extend(audit_german_beta(browser, origin, name, out))
                        all_rows.extend(audit_french_beta(browser, origin, name, out))
                    finally:
                        browser.close()
        finally:
            server.shutdown()
            server.server_close()
            thread.join()
            (out/"report.json").write_text(json.dumps(all_rows,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    print(f"{sum(r['passed'] for r in all_rows)}/{len(all_rows)} cases passed. Report: {out/'report.json'}")
    return 0 if all_rows and all(r["passed"] for r in all_rows) else 1

if __name__ == "__main__":
    raise SystemExit(main())
