#!/usr/bin/env python3
"""Focused production phase smoke test. Runs on packaged assets before upload."""
import argparse
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument("url")
parser.add_argument("--engine",choices=["chromium","firefox","webkit"],default="chromium")
args=parser.parse_args()
base=args.url.rstrip("/")+"/"

with sync_playwright() as p:
    browser=getattr(p,args.engine).launch()
    context=browser.new_context(viewport={"width":1280,"height":800},reduced_motion="reduce")
    page=context.new_page()
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    def go(query):
        page.goto(base+query,wait_until="load")
        expect(page.locator(".chapter").first).to_be_visible()
        assert not errors,errors
    def geometry():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),("overflow",page.url,page.viewport_size)
    for code,headline in [("tr","Sınırsız hesaplama gücü. Yine de gizli."),("en","Unlimited computing power. Still private.")]:
        go("?lang="+code)
        expect(page.locator("html")).to_have_attribute("data-v2","true")
        expect(page.locator("h1")).to_have_text(headline)
        expect(page.locator("#hero-device")).to_have_attribute("data-expanded","true")
        assert page.locator(".chapter").evaluate_all("(xs)=>xs.map(x=>x.id)")==["why","security","math","endpoint","device","call","research"]
        assert page.locator("#language option").count()==41
        assert page.locator(".library-card").count()==7
        assert page.locator("#v2-cipher").inner_text().strip()
        page.locator("#v2-leak").click()
        expect(page.locator("#v2-leak-result [data-leaked]")).to_have_attribute("data-leaked","true")
        page.locator("#v2-leak").click()
        expect(page.locator("#v2-leak-result [data-leaked]")).to_have_attribute("data-leaked","false")
        page.locator(".v2-xor summary").click()
        assert "1010 ⊕ 0110 = 1100" in page.locator("#v2-xor-status").inner_text()
        page.locator("#hero-inside").click()
        expect(page.locator("#hero-device")).to_have_attribute("data-expanded","false")
        for w,h in [(320,568),(390,844),(768,1024),(1440,900)]:
            page.set_viewport_size({"width":w,"height":h})
            geometry()
        page.set_viewport_size({"width":1280,"height":800})
        page.locator("#theme").click()
        geometry()
        for view,selector in [("engineering","#generation-budget"),("qr","#qr-how"),("sources","#timeline")]:
            go("?lang="+code+"&view="+view)
            assert page.locator(selector).count()==1,(code,view)
            geometry()
        for kind in ["whitepaper","research","provisioning","technical-register"]:
            route=kind+"/"+("" if code=="en" and kind in ["whitepaper","technical-register"] else code+"/")
            response=page.goto(urljoin(base,route),wait_until="load")
            assert response and response.ok,(code,route)
            expect(page.locator("html")).to_have_attribute("data-v2","true")
            assert page.locator("#language option").count()==41
            geometry()
        print("V2 phase smoke passed:",code,flush=True)
    go("?lang=de")
    assert page.locator("html").get_attribute("data-v2") is None
    assert page.locator("#language option").count()==41
    page.locator("#language").select_option("tr")
    expect(page.locator("html")).to_have_attribute("data-v2","true")
    expect(page.locator("h1")).to_have_text("Sınırsız hesaplama gücü. Yine de gizli.")
    page.locator("#language").select_option("ar")
    expect(page.locator("html")).to_have_attribute("dir","rtl")
    assert page.locator("html").get_attribute("data-v2") is None
    geometry()
    assert not errors,errors
    browser.close()
print("V2 phase browser smoke passed",flush=True)
