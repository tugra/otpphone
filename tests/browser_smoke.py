#!/usr/bin/env python3
"""Optional real browser test. Run locally after installing playwright; no automatic CI."""
import argparse, os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument("--browser",choices=("chromium","firefox","webkit"),default="chromium")
args=parser.parse_args()
out=ROOT/"test-results"
out.mkdir(exist_ok=True)
def story_regression(browser):
    for width,height in [(390,844),(1280,650),(1440,900)]:
        for scheme in ("light","dark"):
            page=browser.new_page(viewport={"width":width,"height":height},color_scheme=scheme,reduced_motion="no-preference")
            page.goto((ROOT/"research-explorer.html").as_uri(),wait_until="load")
            expected=64 if width<=1180 else 68
            for lang in ("en","tr"):
                assert page.evaluate("getComputedStyle(document.documentElement).colorScheme")==scheme
                assert page.evaluate("getComputedStyle(document.body).backgroundColor")==("rgb(234, 236, 233)" if scheme=="light" else "rgb(37, 39, 41)")
                assert page.evaluate("new Set(Array.from(document.querySelectorAll('.chapter,.studio-hero'),e=>getComputedStyle(e).backgroundColor)).size")==1
                for fraction,stage in [(0,"0"),(.50,"1"),(1,"2"),(0,"0")]:
                    page.evaluate("""(f)=>{const t=document.querySelector('.story-track'),v=document.querySelector('.story-visual');const span=Math.max(1,t.offsetHeight-v.offsetHeight);const start=v.offsetHeight*.36+80;window.scrollTo({top:window.scrollY+t.getBoundingClientRect().top-start+span*f,behavior:'instant'})}""",fraction)
                    page.wait_for_function("(s)=>document.querySelector('.story-visual').dataset.stage===s",arg=stage)
                    assert page.locator("#site-header").bounding_box()["height"]==expected
                    assert page.locator(".product-exploded").is_visible()
                    assert page.locator(".story-visual").evaluate("e=>parseFloat(getComputedStyle(e).getPropertyValue(\'--product-rear\'))")>=.07
                page.locator("#plain-options button").nth(1).click()
                assert "71 29 B4 0D" in page.locator("#plain-result .fixed").inner_text()
                if lang=="en": page.locator("#lang").select_option("tr")
            page.close()
    print("Story regression passed: 3 viewports × 2 themes × 2 locales, reversible scroll.")
def polish_regression(browser):
    for width,height in [(320,568),(390,844),(1280,650),(1440,900)]:
        page=browser.new_page(viewport={"width":width,"height":height},color_scheme="dark",reduced_motion="no-preference")
        page.goto((ROOT/"research-explorer.html").as_uri(),wait_until="load")
        for lang in ("en","tr"):
            assert page.locator("html").get_attribute("data-theme")=="dark"
            page.locator("#theme-toggle").click()
            assert page.locator("html").get_attribute("data-theme")=="light"
            assert page.evaluate("getComputedStyle(document.documentElement).colorScheme")=="light"
            assert page.evaluate("""()=>{try{return localStorage.getItem(\'otpphone-theme\')===\'light\'}catch{return true}}""")
            page.locator("#theme-toggle").click()
            assert page.locator("html").get_attribute("data-theme")=="dark"
            assert page.locator("#threat .editorial-note").is_visible()
            assert page.locator(".proof-note").is_visible()
            assert page.locator(".engineering-note").is_visible()
            assert page.locator("details[data-kind=math]").get_attribute("open") is None
            page.locator("details[data-kind=math]>summary").click()
            assert page.locator("#enum-details .enum-grid > div").count()==16
            assert page.locator("#enum-details").is_visible()
            page.locator("details[data-kind=math]>summary").click()
            target=page.locator("#future .heading h2")
            for edge in ("bottom","middle","top","middle"):
                page.evaluate("""edge=>{const e=document.querySelector('#future .heading h2');const rect=e.getBoundingClientRect();const y=parseFloat(e.style.getPropertyValue('--reveal-y'))||0;const top=rect.top-y;const dest=edge==='bottom'?innerHeight-50:edge==='top'?90-rect.height:innerHeight*.45;window.scrollTo({top:scrollY+top-dest,behavior:'instant'})}""",edge)
                page.wait_for_timeout(150)
                alpha=float(target.evaluate("e=>getComputedStyle(e).opacity"))
                assert alpha>=.999,(width,lang,edge,alpha)
                y=float(target.evaluate("e=>parseFloat(e.style.getPropertyValue('--reveal-y'))||0"))
                assert (y>0 if edge=="bottom" else y<0 if edge=="top" else abs(y)<.1),(width,lang,edge,y)
                assert page.locator("#site-header").bounding_box()["height"]==(64 if width<=1180 else 68)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            if lang=="en": page.locator("#lang").select_option("tr")
        page.locator("#theme-system").click()
        assert page.locator("#theme-system").get_attribute("aria-pressed")=="true"
        page.close()
    print("Theme, technical disclosure and reversible content-reveal checks passed.")
def header_regression(browser):
    for width,height in [(320,568),(390,844),(768,1024),(1024,768),(1180,720),(1181,720),(1280,650),(1440,780),(1920,1080)]:
        for motion in ("no-preference","reduce"):
            page=browser.new_page(viewport={"width":width,"height":height},reduced_motion=motion)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto((ROOT/"research-explorer.html").as_uri(),wait_until="load")
            for lang in ("en","tr"):
                expected=64 if width<=1180 else 68
                page.wait_for_timeout(400)
                assert page.locator("#site-header").bounding_box()["height"]==expected,(width,height,lang,motion,"initial header")
                for fraction in (0,.2,.65,1,0):
                    page.evaluate("(f)=>window.scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*f,behavior:'instant'})",fraction)
                    page.wait_for_timeout(100)
                    box=page.locator("#site-header").bounding_box()
                    assert box["height"]==expected and abs(box["y"])<=1,(width,height,lang,motion,fraction,box)
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(width,lang,"horizontal overflow")
                if width<=1180:
                    page.locator("#menu-toggle").click()
                    assert page.locator("#nav").is_visible()
                    assert page.locator("#nav").bounding_box()["height"]<=height*.5+1
                    assert page.locator("#site-header").bounding_box()["height"]==expected
                    page.locator("#nav a").first.focus()
                    page.keyboard.press("Escape")
                    assert not page.locator("#nav").is_visible()
                else:
                    assert page.locator("#nav").is_visible()
                    assert page.locator("#nav").bounding_box()["x"]+page.locator("#nav").bounding_box()["width"]<=width
                page.wait_for_timeout(600)
                assert page.locator("#site-header").bounding_box()["height"]==expected
                if lang=="en": page.locator("#lang").select_option("tr")
            assert not errors,errors
            page.close()
    print("Header regression passed: 9 viewports × 2 motion modes × 2 locales.")
with sync_playwright() as p:
    opts={"headless":True}
    if args.browser=="chromium" and os.environ.get("CHROMIUM_PATH"):
        opts["executable_path"]=os.environ["CHROMIUM_PATH"]
    browser=getattr(p,args.browser).launch(**opts)
    header_regression(browser)
    story_regression(browser)
    polish_regression(browser)
    for width,height in [(320,800),(375,667),(390,844),(430,932),(768,1024),(1024,768),(1280,650),(1440,780),(1440,900),(1920,1080)]:
        page=browser.new_page(viewport={"width":width,"height":height},reduced_motion="reduce")
        errors, external=[],[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.on("request",lambda r:external.append(r.url) if r.url.startswith(("http://","https://")) else None)
        page.goto((ROOT/"research-explorer.html").as_uri(),wait_until="load")
        for lang in ("en","tr"):
            assert page.locator("html").get_attribute("lang")==lang
            assert page.locator("#lang").input_value()==lang
            assert page.locator("#motion-toggle").count()==0
            assert page.locator(".chapter").count()==8
            assert page.locator(".studio-art img").evaluate("(e)=>e.complete && e.naturalWidth>0")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(width,lang,"overflow")
            if width<=1180:
                assert not page.locator("#nav").is_visible()
                page.locator("#menu-toggle").click()
                assert page.locator("#nav").is_visible()
                page.locator("#nav a").first.focus()
                page.keyboard.press("Escape")
                assert not page.locator("#nav").is_visible()
            else:
                assert page.locator("#nav").is_visible()
            page.locator("details[data-kind=math]").evaluate("(e)=>e.open=true")
            page.locator("details[data-kind=engineering]").evaluate("(e)=>e.open=true")
            page.locator("#flowtabs button").nth(1).click()
            assert page.locator("#flow .node.alert").count()==1
            bit=page.locator("#bits button").first
            value=bit.inner_text()
            bit.click()
            assert bit.inner_text()!=value
            page.locator("#network-tabs button").nth(2).click()
            assert page.locator("#network-tabs button").nth(2).get_attribute("aria-pressed")=="true"
            assert page.locator(".network-mobile").is_visible()==(width<=600)
            assert page.locator("#network-graphic > svg").is_visible()==(width>600)
            assert page.locator("#topic-guide").is_visible()
            assert page.locator("#guide-results a").count()==23
            page.locator("#guide-query").fill("Raspberry Pi")
            assert page.locator("#guide-results a").count()==1
            page.locator("#guide-clear").click()
            assert page.locator("#guide-results a").count()==23
            page.locator("#guide-results a[href='#build-parts']").click()
            assert page.evaluate("location.hash")=="#build-parts"
            assert page.locator("#requirements").is_visible()
            page.locator("#reg-filters button").nth(2).click()
            assert page.locator("#reg-list button").count()==3
            if width<=800:
                page.locator("#reg-select").select_option("CR-02")
            else:
                page.locator("#reg-list button[data-req='CR-02']").click()
            assert "CR-02" in page.locator("#reg-detail").inner_text()
            page.locator("#reg-filters button").first.click()
            assert page.locator("#voice-validation").is_visible()
            assert "25%" in page.locator("#voice-output").inner_text()
            page.locator("#voice-data").fill("loss\n100")
            assert "50%" in page.locator("#voice-output").inner_text()
            page.locator("#voice-reset").click()
            assert page.locator("#physical-budget").is_visible()
            assert ("5.42 h" if lang=="en" else "5,42 h") in page.locator("#power-output").inner_text()
            page.locator("#mem-display").select_option("2")
            assert ("922.5 KiB" if lang=="en" else "922,5 KiB") in page.locator("#mem-output").inner_text()
            page.locator("#mem-display").select_option("0")
            assert page.locator("#link-budget").is_visible()
            assert ("20.16 MB" if lang=="en" else "20,16 MB") in page.locator("#link-results").inner_text()
            page.locator("#alloc-reserve").click()
            assert page.locator(".allocator-cells .alloc-reserved").count()==4
            page.locator("#alloc-crash").click()
            assert page.locator(".allocator-cells .alloc-spent").count()==8
            page.locator("#alloc-rollback").click()
            assert page.locator(".allocator-cells .alloc-reused").count()==4
            page.locator("#alloc-reset").click()
            assert page.locator(".allocator-cells .alloc-unused").count()==16
            assert page.locator("#prototype-build").is_visible()
            assert page.locator("#build-parts-grid .build-part").count()==15
            page.locator("#build-filters button").nth(2).click()
            assert page.locator("#build-parts-grid .build-part").count()==3
            page.locator("#build-filters button").first.click()
            page.locator("#build-steps button").last.click()
            assert page.locator(".bench-layer.test.installed").count()==1
            page.locator("#build-steps button").first.click()
            assert page.locator(".bench-layer.red.pending").count()==1
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            page.locator("#layer-tabs button").nth(3).click()
            assert "BLACK" in page.locator("#layer-info").inner_text()
            page.locator("#journey-modes button").nth(2).click()
            page.locator("#journey-steps button").nth(4).click()
            assert "0xED" in page.locator("#journey-diagram").inner_text()
            assert ("Rejected" if lang=="en" else "Reddedildi") in page.locator("#journey-diagram").inner_text()
            page.locator("#threat-scenarios button").nth(2).click()
            assert ("Not protected" if lang=="en" else "Korunmaz") in page.locator("#threat-outcomes").inner_text()
            page.locator("#case-filters button").nth(1).click()
            assert page.locator("#case-list button").count()==6
            assert page.locator("#case-page").inner_text()=="1–6 / 9"
            page.locator("#case-next").click()
            assert page.locator("#case-list button").count()==3
            assert page.locator("#case-next").is_disabled()
            page.locator("#case-prev").click()
            page.locator("#case-list button").filter(has_text="Graphite Caught").click()
            assert "Graphite Caught" in page.locator("#case-detail").inner_text()
            assert page.locator("#case-list").evaluate("e=>e.scrollHeight<=e.clientHeight+1")
            assert page.locator(".case-link").evaluate("""e=>{const s=getComputedStyle(e),r=getComputedStyle(document.documentElement);const a=document.createElement('span');a.style.color=r.getPropertyValue('--theme-on-action');a.style.backgroundColor=r.getPropertyValue('--theme-action');e.append(a);const expected=getComputedStyle(a);const ok=s.color===expected.color&&s.backgroundColor===expected.backgroundColor;a.remove();return ok}""")
            page.locator("#work-slider").fill("16")
            assert page.locator("#work-compare .found").count()==1
            assert page.locator("#work-compare .possible").count()==16
            page.locator("#tag-guess").fill("16")
            assert page.locator("#tag-num").inner_text()=="16"
            page.locator("#source-search").fill("Shannon")
            assert page.locator("#sources .source").count()==1
            page.locator("#source-search").fill("not-a-real-source")
            assert page.locator(".source-empty").count()==1
            page.locator("#source-clear").click()
            assert page.locator("#sources .source").count()==12
            page.locator("#source-more").click()
            assert page.locator("#sources .source").count()==24
            page.locator("#source-all").click()
            assert page.locator("#sources .source").count()==64
            page.locator("#source-all").click()
            assert page.locator("#sources .source").count()==12
            assert page.locator(".studio-art img").evaluate("(e)=>getComputedStyle(e).animationName")=="none"
            if width>=1024:
                page.evaluate("window.scrollTo(0,0)")
                assert page.locator(".studio-primary").bounding_box()["y"]+page.locator(".studio-primary").bounding_box()["height"] <= height+1, (width,height,lang,"CTA below fold")
                assert page.locator(".studio-art").bounding_box()["y"]+page.locator(".studio-art").bounding_box()["height"] <= height+1, (width,height,lang,"device below fold")
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=str(out/f"{args.browser}-{width}-{lang}.png"))
            if lang=="en": page.locator("#lang").select_option("tr")
        assert not errors, errors
        assert not external, external
        page.close()
    browser.close()
print("Browser smoke tests passed in 10 viewports × 2 languages.")
