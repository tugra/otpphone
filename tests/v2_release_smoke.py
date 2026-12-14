#!/usr/bin/env python3
"""Full-locale production smoke against the exact packaged site assets."""
import argparse
import json
from pathlib import Path
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument("url")
parser.add_argument("--engine",choices=["chromium","firefox","webkit"],default="chromium")
parser.add_argument("--review",action="store_true",help="expect the complete review package, including unactivated locales")
args=parser.parse_args()
base=args.url.rstrip("/")+"/"
sizes=[(320,568),(390,844),(768,1024),(1280,720),(1440,900),(1920,1080)]
root=Path(__file__).resolve().parent.parent
release=json.loads((root/"localization/releases.json").read_text())
v2_release=json.loads((root/"localization/v2/releases.json").read_text())
expected_locales=["en","tr",*release["active"],*(release["review"] if args.review else [])]
expected_v2=(v2_release["completed"] if args.review else v2_release.get("active",[]))
kdc_release=json.loads((root/"localization/kdc-research/releases.json").read_text())
expanded_kdc=set(kdc_release["active"])
assert expanded_kdc|set(kdc_release["legacy"])==set(expected_locales)
assert not expanded_kdc&set(kdc_release["legacy"])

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

    # Derive expectations from the same release manifests used by packaging.
    go("?lang=en")
    codes=page.evaluate("Object.keys(window.OTPV2Copy)")
    selector=page.locator("#language option").evaluate_all("xs=>xs.map(x=>x.value)")
    assert set(codes)==set(expected_v2),("V2 manifest mismatch",set(expected_v2)-set(codes),set(codes)-set(expected_v2))
    assert set(selector)==set(expected_locales),("selector/locale manifest mismatch",set(expected_locales)-set(selector),set(selector)-set(expected_locales))
    assert set(codes)<=set(selector),("selector/V2 mismatch",set(codes)-set(selector))

    for code in codes:
        go("?lang="+code)
        copy=page.evaluate("c=>window.OTPV2Copy[c]",code)
        expect(page.locator("html")).to_have_attribute("data-v2","true")
        expect(page.locator("html")).to_have_attribute("lang",code)
        expect(page.locator("html")).to_have_attribute("dir","rtl" if code in {"ar","he","fa"} else "ltr")
        expect(page.locator("#language")).to_have_value(code)
        expect(page.locator("h1")).to_have_text(copy["hero"]["headline"])
        expect(page.locator("#endpoint")).to_contain_text(copy["endpoint"]["comparison"])
        expect(page.locator("#call")).to_contain_text(copy["pair"]["trusted"])
        expect(page.locator('#call a[href$="#trusted-key-distribution"]')).to_have_count(1)
        assert all(name in copy["endpoint"]["comparison"] for name in ("Signal","SimpleX","Session","Threema","Element","Briar","Delta Chat")),code
        expect(page.locator("#hero-device")).to_have_attribute("data-expanded","false")
        expect(page.locator("#hero-inside")).to_have_attribute("aria-pressed","false")
        page.locator("#hero-inside").click()
        expect(page.locator("#hero-device")).to_have_attribute("data-expanded","true")
        page.locator("#hero-inside").click()
        expect(page.locator("#hero-device")).to_have_attribute("data-expanded","false")
        assert page.locator(".chapter").evaluate_all("xs=>xs.map(x=>x.id)")==["why","security","math","endpoint","device","call","research"]
        assert page.locator(".library-card").count()==7
        cards=page.locator("#research .library-card")
        assert cards.locator("svg.library-icon").count()==7,code
        assert len(set(cards.evaluate_all("xs=>xs.map(x=>x.href)")))==7,code
        for w,h in [(320,568),(390,844),(1280,800)]:
            page.set_viewport_size({"width":w,"height":h})
            rects=cards.evaluate_all("xs=>xs.map(x=>({w:x.getBoundingClientRect().width,h:x.getBoundingClientRect().height,x:x.getBoundingClientRect().x,y:x.getBoundingClientRect().y,sw:x.scrollWidth,cw:x.clientWidth}))")
            assert all(r["h"]>=44 and r["sw"]<=r["cw"]+2 for r in rects),(code,w,rects)
            if w>600:
                assert rects[0]["w"]>rects[1]["w"] and abs(rects[1]["w"]-rects[2]["w"])<2 and abs(rects[1]["y"]-rects[2]["y"])<2,(code,w,rects)
            else:
                assert all(abs(r["w"]-rects[0]["w"])<2 for r in rects),(code,w,rects)
            geometry()
        page.set_viewport_size({"width":1280,"height":800})
        assert page.locator(".hero-art .v2-device-dock").count()==1
        for card in [".hero-art","#hero-device",".v2-panopticon"]:
            assert page.locator(card).evaluate("e=>{const s=getComputedStyle(e);return s.overscrollBehavior==='auto' && s.overflowY==='clip' && s.touchAction.includes('pan-y')}"),(code,card,"card traps scroll")

        assert page.locator(".hero-art .v2-hero-signal").count()==0
        assert page.locator("#math .v2-otp-invariant").count()==1
        demo=page.locator("#security .v2-security-demo")
        expect(demo).to_have_attribute("data-power","0")
        assert demo.locator(".v2-search-keys>i").count()==12
        assert demo.locator(".v2-otp-option").count()==3
        assert demo.locator(".v2-short-secret>i").count()==1
        assert demo.locator(".v2-fresh-secret").first.locator("i").count()==8
        assert demo.locator(".v2-model-search .v2-derived-stream>i").count()==8
        invariant=demo.locator(".v2-model-secret").inner_text()
        for level,key in enumerate(["limited","more","exhaustive"]):
            choice=demo.locator('[data-power-choice="'+str(level)+'"]')
            choice.click()
            expect(demo).to_have_attribute("data-power",str(level))
            expect(choice).to_have_attribute("aria-pressed","true")
            expect(demo.locator("[data-search-status]")).to_have_text(copy["diagram"][key])
            assert demo.locator(".v2-model-secret").inner_text()==invariant
            assert demo.locator('[aria-pressed="true"]').count()==1
        demo.locator('[data-power-choice="0"]').click()

        assert page.locator("#v2-cipher").inner_text().strip()
        page.locator("#v2-leak").click()
        expect(page.locator("#v2-leak-result [data-leaked]")).to_have_attribute("data-leaked","true")
        page.locator("#v2-leak").click()
        expect(page.locator("#v2-leak-result [data-leaked]")).to_have_attribute("data-leaked","false")
        page.locator(".v2-xor summary").click()
        assert "1010 ⊕ 0110 = 1100" in page.locator("#v2-xor-status").inner_text()

        # The navigation links must be centered between the two visible side groups.
        for width in (1081, 1280, 1440, 1920):
            page.set_viewport_size({"width":width,"height":800})
            geometry()
            gaps=page.evaluate("""()=>{
                const rect=e=>e.getBoundingClientRect();
                const edges=[rect(document.querySelector('#site-header .brand')),rect(document.querySelector('#site-header .controls'))].sort((a,b)=>a.left-b.left);
                const links=[...document.querySelectorAll('#site-header nav a')].map(rect);
                return [Math.min(...links.map(r=>r.left))-edges[0].right,edges[1].left-Math.max(...links.map(r=>r.right))];
            }""")
            assert min(gaps)>=0 and abs(gaps[0]-gaps[1])<=2,(code,width,"header symmetry",gaps)
        # Exercise responsive geometry for each localized home edition.
        for w,h in sizes:
            page.set_viewport_size({"width":w,"height":h})
            geometry()
            rects=demo.locator(".v2-security-models>.v2-cell").evaluate_all("es=>es.map(e=>({x:e.getBoundingClientRect().x,y:e.getBoundingClientRect().y,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))")
            if w>760:
                assert abs(rects[0]["y"]-rects[1]["y"])<1 and abs(rects[0]["w"]-rects[1]["w"])<1 and abs(rects[0]["h"]-rects[1]["h"])<1,(code,w,rects)
            else:
                assert rects[1]["y"]>rects[0]["y"] and abs(rects[0]["w"]-rects[1]["w"])<1,(code,w,rects)
            assert demo.evaluate("e=>e.scrollWidth<=e.clientWidth+1"),(code,w,"diagram overflow")
            art=page.locator("#hero-device > .touch-art")
            assert art.bounding_box()["height"]>=270,(code,w,h,"device too small")
            assert page.locator("#hero-device").evaluate("e=>getComputedStyle(e).backgroundImage")=="none",(code,w,h,"decorative background")
            assert page.locator("#hero-inside").bounding_box()["height"]>=44
            theme=page.locator("#theme").bounding_box()
            assert abs(theme["width"]-theme["height"])<1,(code,w,h,"theme not circular")
            assert page.locator("#language").evaluate("e=>getComputedStyle(e).appearance")=="none"
            assert page.evaluate("getComputedStyle(document.documentElement).overscrollBehavior")=="none"
        page.set_viewport_size({"width":1280,"height":800})

        # Both themes and each V2 view must remain available for every language.
        page.locator("#theme").click()
        geometry()
        for view,selector in [("engineering","#generation-budget"),("qr","#qr-how"),("sources","#timeline")]:
            go("?lang="+code+"&view="+view)
            assert page.locator(selector).count()==1,(code,view)
            assert page.locator("html").get_attribute("data-v2")=="true"
            assert page.locator('#main').get_attribute('data-reading-view')==view,(code,view)
            if view in ('qr','sources'):
                expect(page.locator('.secondary-reading')).to_have_count(1)
                expect(page.locator('.secondary-toc a')).to_have_count(4 if view=='qr' else 1)
                for w,h in [(320,568),(768,1024),(1280,800)]:
                    page.set_viewport_size({'width':w,'height':h});geometry()
                page.set_viewport_size({'width':1280,'height':800})
            geometry()

        # All four reference editions are published in every locale (164 routes).
        for kind in ["whitepaper","research","provisioning","technical-register"]:
            route=kind+"/"+("" if code=="en" and kind in ["whitepaper","technical-register"] else code+"/")
            response=page.goto(urljoin(base,route),wait_until="load")
            assert response and response.ok,(code,route,response.status if response else None)
            expect(page.locator("html")).to_have_attribute("lang",code)
            for w,h in [(320,568),(390,844),(1280,800)]:
                page.set_viewport_size({"width":w,"height":h})
                geometry()

            assert page.locator("html").get_attribute("data-v2")=="true",(code,route,"V2 not mounted")
            if kind in ('whitepaper','research','provisioning'):
                expect(page.locator('.paper-reading-layout')).to_have_count(1)
                expect(page.locator('.paper-contents .document-toc')).to_have_count(1)
            if kind=="research":
                comparison=page.locator("#comparison")
                rows=comparison.locator(".protocol-row")
                assert rows.count()==13,(code,route,"comparison row count")
                assert rows.locator('a[href="https://grapheneos.org/features"]').count()==1,(code,route)
                # The reference UI collapses all but the first document section.
                # Exercise its public TOC link before checking visible content.
                page.locator('.document-toc a[href="#comparison"]').click()
                expect(comparison.locator(":scope > details")).to_have_attribute("open","")
                expect(comparison.locator(".protocol-row:visible")).to_have_count(13)
                expect(rows.get_by_role("link",name="GrapheneOS",exact=True)).to_be_visible()
                for name in ("Threema","Element / Matrix","Briar","Delta Chat"):
                    link=rows.get_by_role("link",name=name,exact=True)
                    expect(link).to_have_count(1)
                    expect(link).to_be_visible()
                geometry()
            elif kind=="provisioning":
                kdc=page.locator("#trusted-key-distribution")
                expect(kdc).to_have_count(1)
                expect(page.locator(".document-toc a")).to_have_count(7)
                expect(page.locator(".provision-paths .pv-path")).to_have_count(2)
                expect(page.locator(".provision-paths")).to_be_visible()
                page.locator('.provision-paths a[href="#topic-2"]').click()
                expect(page.locator("#topic-2 .pv-direct")).to_be_visible()
                page.locator('.provision-paths a[href="#trusted-key-distribution"]').click()
                expect(kdc.locator(":scope > details")).to_have_attribute("open", "")
                expect(kdc.locator("summary h2")).to_have_text(copy["pair"]["trustedTitle"])
                if code in expanded_kdc:
                    guide=kdc.locator(".kdc-research")
                    expect(guide).to_be_visible()
                    expect(guide.locator(".research-chapter")).to_have_count(9)
                    expect(guide.locator("figure")).to_have_count(8)
                    expect(guide.locator(".phase")).to_have_count(3)
                    expect(guide.locator(".toc a")).to_have_count(9)
                    expect(guide.locator('.kdc-chapter-panel')).to_have_count(9)
                    expect(guide.locator('.kdc-chapter-panel[open]')).to_have_count(1)
                    guide.locator('.kdc-contents > summary').click()
                    guide.locator('.toc a[href="#kdc-xor"]').click()
                    expect(guide.locator('#kdc-xor > details')).to_have_attribute('open','')
                    expect(guide.locator('.kdc-chapter-panel[open]')).to_have_count(1)
                    for frag in ("kdc-xor","kdc-isolation","kdc-distributed"):
                        page.goto(urljoin(base,route)+"#"+frag,wait_until="load")
                        expect(kdc.locator(":scope > details")).to_have_attribute("open", "")
                        expect(guide.locator("#"+frag+" > details")).to_have_attribute('open','')
                        expect(guide.locator("#"+frag)).to_be_visible()
                    page.goto(urljoin(base,route)+"#kdc-trust",wait_until="load")
                    text=lambda k: guide.locator('[data-copy="'+k+'"]').text_content()
                    expect(guide.locator("#trust-result")).to_have_text(text("possible"))
                    for flag in ("retains","observes","direct"):
                        guide.locator("#"+flag).click()
                        expect(guide.locator("#trust-result")).to_have_text(text("not"))
                        guide.locator("#"+flag).click()
                        expect(guide.locator("#trust-result")).to_have_text(text("possible"))
                    page.goto(urljoin(base,route)+"#kdc-distributed",wait_until="load")
                    guide.locator("#share3").click()
                    expect(guide.locator("#distributed-result")).to_have_text(text("allknown"))
                    guide.locator("#share3").click()
                    expect(guide.locator("#distributed-result")).to_have_text(text("oneunknown"))
                    page.goto(urljoin(base,route)+"#kdc-xor",wait_until="load")
                    expect(guide.locator('.xor-inputs .bitrow')).to_have_count(3)
                    for w,h in [(320,568),(390,844),(768,1024),(1280,800)]:
                        page.set_viewport_size({'width':w,'height':h});geometry()
                        rows=guide.locator('#kdc-xor .bits').evaluate_all('xs=>xs.map(e=>({x:e.getBoundingClientRect().x,w:e.getBoundingClientRect().width,heights:[...e.children].map(c=>c.getBoundingClientRect().height)}))')
                        assert len(rows)==7 and max(r['w'] for r in rows)-min(r['w'] for r in rows)<=2,(code,w,rows)
                        assert max(r['x'] for r in rows)-min(r['x'] for r in rows)<=2,(code,w,rows)
                        hs=[h for r in rows for h in r['heights']];assert min(hs)>=30 and max(hs)-min(hs)<=1,(code,w,hs)
                    page.set_viewport_size({'width':1280,'height':800})
                    bits=lambda attr,k: "".join(guide.locator('['+attr+'^="'+k+':"]').all_text_contents())
                    for key in ("K","W_A","W_B"):
                        guide.locator('[data-bit="'+key+':0"]').click()
                        k=bits("data-bit","K")
                        assert bits("data-result","R_A")==bits("data-result","R_B")==k,code
                        for peer in ("A","B"):
                            assert int(bits("data-result","C_"+peer),2)==int(k,2)^int(bits("data-bit","W_"+peer),2),code
                    page.goto(urljoin(base,route)+"#kdc-scale",wait_until="load")
                    guide.locator("#users").fill("100")
                    expect(guide.locator("#pairs")).to_have_text(page.evaluate("c=>new Intl.NumberFormat(c).format(4950)",code))
                    guide.locator("#size").fill("75")
                    expect(guide.locator("#wrap")).to_have_text(page.evaluate("c=>new Intl.NumberFormat(c).format(150)+' GB'",code))
                else:
                    expect(kdc.locator("h3")).to_have_count(6)
                    expect(kdc.locator(".kdc-architecture")).to_be_visible()
                    expect(kdc.locator(".pv-phase")).to_have_count(3)
                    expect(kdc.locator(".kdc-research")).to_have_count(0)
                    page.goto(urljoin(base,route)+"#kdc-xor",wait_until="load")
                    expect(kdc.locator(":scope > details")).to_have_attribute("open", "")
                assert page.locator("#topic-3 .pv-reserve").count()==1
                assert page.locator("#topic-4 .pv-device").count()==1
                for frag in ("topic-3","topic-4","topic-5","topic-6","trusted-key-distribution"):
                    page.goto(urljoin(base,route)+"#"+frag,wait_until="load")
                    target="trusted-key-distribution" if frag=="topic-6" else frag
                    expect(page.locator("#"+target+" > details")).to_have_attribute("open", "")
                for frag in ("topic-3","topic-4"):
                    page.locator('.document-toc a[href="#'+frag+'"]').click()
                    expect(page.locator("#"+frag+" > details")).to_have_attribute("open", "")
                expect(page.locator("#topic-4")).to_have_count(1)
                if code in expanded_kdc:
                    page.goto(urljoin(base,route)+"#trusted-key-distribution",wait_until="load")
                    page.locator('.kdc-research .kdc-chapter-panel').evaluate_all('xs=>xs.forEach(d=>d.open=true)')
                for w,h in [(320,568),(390,844),(1280,800)]:
                    page.set_viewport_size({"width":w,"height":h})
                    geometry()
                    if code in expanded_kdc:
                        assert kdc.locator(".kdc-research figure").evaluate_all("xs=>xs.every(e=>e.scrollWidth<=e.clientWidth+2)"),(code,"expanded KDC diagram overflow")
                    else:
                        assert kdc.locator(".kdc-architecture").evaluate("e=>e.scrollWidth<=e.clientWidth+2"),(code,"legacy KDC diagram overflow")
                if code in expanded_kdc:
                    page.locator("#theme").click()
                    for w,h in [(320,568),(390,844),(768,1024),(1280,800)]:
                        page.set_viewport_size({"width":w,"height":h})
                        geometry()
                        assert kdc.locator(".kdc-research figure").evaluate_all("xs=>xs.every(e=>e.scrollWidth<=e.clientWidth+2)"),(code,"alternate theme KDC overflow")
                    page.locator("#theme").click()
            elif kind=="technical-register":
                assert page.locator('section[id^="register-"] article').count()==176,(code,route)
            assert set(page.locator("#language option").evaluate_all("xs=>xs.map(x=>x.value)"))==set(expected_locales)
            geometry()
        print("V2 locale and reference routes passed:",code,flush=True)

    # Verify deep-link preservation across newly expanded and RTL locales.
    page.set_viewport_size({"width":1280,"height":800})
    page.goto(urljoin(base,"provisioning/en/#kdc-xor"),wait_until="load")
    expect(page.locator("#kdc-xor")).to_be_visible()
    assert expanded_kdc==set(expected_locales) and not kdc_release["legacy"]
    for language in ("ga","is","mt","fa","he","tr","en"):
        page.locator("#language").select_option(language)
        expect(page.locator("html")).to_have_attribute("lang",language)
        expect(page.locator("#trusted-key-distribution > details")).to_have_attribute("open", "")
        expect(page.locator("#kdc-xor")).to_be_visible()
        assert page.url.endswith("#kdc-xor"),(language,page.url)
        expect(page.locator(".kdc-research .research-chapter")).to_have_count(9)
        geometry()

    # Exercise the actual selector in both directions and ensure saved language
    # follows the user's choice.
    go("?lang=en")
    page.locator("#language").select_option("ja")
    expect(page.locator("html")).to_have_attribute("lang","ja")
    expect(page.locator("html")).to_have_attribute("data-v2","true")
    assert page.evaluate("localStorage.getItem('otp-next-lang')")=="ja"
    page.locator("#language").select_option("tr")
    expect(page.locator("html")).to_have_attribute("lang","tr")
    expect(page.locator("h1")).to_have_text(page.evaluate("window.OTPV2Copy.tr.hero.headline"))
    assert not errors,errors
    # Chromium CDP dispatches native touch gestures instead of synthetic DOM events.
    if args.engine=="chromium":
        mobile=browser.new_context(viewport={"width":390,"height":844},has_touch=True,is_mobile=True,reduced_motion="reduce")
        touch=mobile.new_page()
        touch.goto(base+"?lang=tr",wait_until="load")
        session=mobile.new_cdp_session(touch)
        for selector in ["#hero-device > .touch-art",".v2-panopticon .v2-pan-svg"]:
            target=touch.locator(selector)
            target.scroll_into_view_if_needed()
            touch.evaluate("(e)=>{const b=e.getBoundingClientRect();window.scrollBy(0,b.top+b.height/2-innerHeight/2)}",target.element_handle())
            b=target.bounding_box()
            x=round(b["x"]+b["width"]/2)
            y=round(b["y"]+b["height"]/2)
            for direction in [-1,1]:
                before=touch.evaluate("scrollY")
                session.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x,"y":y}]})
                for step in range(1,9):
                    session.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":x,"y":y+direction*step*14}]})
                    touch.wait_for_timeout(20)
                session.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
                touch.wait_for_function("([before,direction])=>direction*(before-scrollY)>30",arg=[before,direction])
                touch.wait_for_timeout(250)
                touch.evaluate("(e)=>{const b=e.getBoundingClientRect();window.scrollBy(0,b.top+b.height/2-innerHeight/2)}",target.element_handle())
                b=target.bounding_box()
                x=round(b["x"]+b["width"]/2)
                y=round(b["y"]+b["height"]/2)
        mobile.close()
        print("Native bidirectional touch scrolling over device and panopticon passed",flush=True)
    browser.close()
print("V2 all-language production browser smoke passed:",args.engine,flush=True)
