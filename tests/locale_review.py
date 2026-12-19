#!/usr/bin/env python3
"""Manifest-driven release and review package browser checks."""
import argparse
from urllib.parse import urljoin
import json
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
parser=argparse.ArgumentParser()
parser.add_argument('url')
parser.add_argument('--production',action='store_true')
parser.add_argument('--screenshots',type=Path)
parser.add_argument('--engine',action='append',choices=['chromium','firefox','webkit'])
args=parser.parse_args()
engines=args.engine or ['chromium','firefox','webkit']
base=args.url.rstrip('/')+'/'
manifest=json.loads((Path(__file__).resolve().parent.parent/'localization/releases.json').read_text())
v2_manifest=json.loads((Path(__file__).resolve().parent.parent/'localization/v2/releases.json').read_text())
review=not args.production
expected_codes={'en','tr',*manifest['active'],*(manifest['review'] if review else [])}
v2_codes=set(v2_manifest['active'] if args.production else v2_manifest['completed'])
tested_codes=sorted(expected_codes-{'en','tr'})
root=Path(__file__).resolve().parent.parent
def check_geometry(page, context):
    report=page.evaluate("""() => ({
        viewport: innerWidth, document: document.documentElement.scrollWidth,
        elements: [...document.querySelectorAll('body *')].filter(e=>{
            if (!e.getClientRects().length || e.closest('.table-scroll,svg')) return false;
            const r=e.getBoundingClientRect();
            return r.right>innerWidth+1 || r.left < -1;
        }).slice(0,20).map(e=>({tag:e.tagName,id:e.id,cls:String(e.className),text:e.textContent.trim().slice(0,70),right:Math.round(e.getBoundingClientRect().right)}))
    })""")
    assert report['document']<=report['viewport']+1,(context,report)

with sync_playwright() as p:
    for engine in engines:
        browser=getattr(p,engine).launch()
        for code in tested_codes:
            narrative=json.loads((root/'localization'/f'{code}.json').read_text())
            ui=json.loads((root/'localization'/code/'shared-ui.json').read_text())
            for theme in ['light','dark']:
                ctx=browser.new_context(locale=code,color_scheme=theme,reduced_motion='reduce')
                page=ctx.new_page()
                errors=[]
                page.on('pageerror',lambda e: errors.append(str(e)))
                if code in v2_codes:
                    page.set_viewport_size({'width':390,'height':844})
                    page.goto(base+'?lang='+code,wait_until='domcontentloaded')
                    v2=json.loads((root/'localization/v2'/f'{code}.json').read_text())
                    assert page.locator('html').get_attribute('data-v2')=='true'
                    assert page.locator('.hero h1').inner_text()==v2['hero']['headline']
                    assert page.locator('#hero-device').get_attribute('data-expanded')=='false'
                    page.locator('#hero-inside').click()
                    assert page.locator('#hero-device').get_attribute('data-expanded')=='true'
                    page.locator('#hero-inside').click()
                    assert page.locator('#hero-device').get_attribute('data-expanded')=='false'
                    page.locator('#hero-side').click()
                    assert page.locator('#hero-device').get_attribute('data-view')=='side'
                    page.locator('#hero-side').click()
                    page.locator('#hero-rotation').evaluate("(e)=>{e.value=-90;e.dispatchEvent(new Event('input'))}")
                    assert page.locator('#hero-device').get_attribute('data-angle')=='-90'
                    check_geometry(page,(engine,code,theme,'V2 home'))
                    demo=page.locator('#security .v2-security-demo')
                    assert demo.get_attribute('data-power')=='0'
                    stable=demo.locator('.v2-model-secret').inner_text()
                    for level in range(3):
                        choice=demo.locator('[data-power-choice="'+str(level)+'"]')
                        choice.click()
                        assert choice.get_attribute('aria-pressed')=='true'
                        assert demo.get_attribute('data-power')==str(level)
                        assert demo.locator('.v2-model-secret').inner_text()==stable
                    assert demo.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(engine,code,theme,'diagram overflow')

                    for card in ['.hero-art','#hero-device','.v2-panopticon']:
                        assert page.locator(card).evaluate("e=>{const s=getComputedStyle(e);return s.overscrollBehavior==='auto' && s.overflowY==='clip' && s.touchAction.includes('pan-y')}"),(engine,code,theme,card,'scroll boundary')

                    if code in {'ar','he','fa'}:
                        labels=page.locator('#hero-device .touch-art text').all_text_contents()
                        script={'ar':r'[\u0600-\u06ff]','fa':r'[\u0600-\u06ff]','he':r'[\u0590-\u05ff]'}[code]
                        assert len(labels)>=10 and any(re.search(script,label) for label in labels),(engine,code,theme,'device labels',labels)
                for width,height in [(320,568),(390,844),(1280,720)]:
                    page.set_viewport_size({'width':width,'height':height})
                    view='&view=engineering' if code in v2_codes else ''
                    page.goto(base+'?lang='+code+view,wait_until='domcontentloaded')
                    assert page.locator('html').get_attribute('lang')==code
                    if code in v2_codes:
                        v2=json.loads((root/'localization/v2'/f'{code}.json').read_text())
                        assert page.locator('html').get_attribute('data-v2')=='true'
                        assert page.locator('.v2-page-title h1').inner_text()==v2['lab']['title']
                        palette={'light':('rgb(244, 244, 242)','rgb(36, 39, 43)','#eceef0'),
                                 'dark':('rgb(21, 23, 26)','rgb(231, 232, 233)','#202327')}[theme]
                    else:
                        assert page.locator('.hero h1').inner_text()==narrative['hero']
                        palette={'light':('rgb(232, 233, 235)','rgb(41, 43, 48)','#eff0f2'),
                                 'dark':('rgb(44, 46, 51)','rgb(222, 223, 228)','#35383e')}[theme]
                    colors=page.evaluate("""() => {const r=getComputedStyle(document.documentElement),b=getComputedStyle(document.body);return [b.backgroundColor,b.color,r.getPropertyValue('--surface').trim()]}""")
                    assert tuple(colors)==palette,(code,theme,colors,palette)
                    assert set(page.locator('#language option').evaluate_all('(es)=>es.map(e=>e.value)'))==expected_codes
                    assert page.locator('meta[name=robots][content="noindex,nofollow"]').count()==int(review)
                    assert page.locator('#alphabet-select option').count()==43
                    icon=page.locator('link[rel=icon]').get_attribute('href')
                    response=page.request.get(urljoin(page.url,icon))
                    assert response.ok and '<svg' in response.text() and 'viewBox="0 0 64 64"' in response.text()
                    assert page.locator('#authentication .auth-comparison').is_visible()
                    assert page.locator('#authentication .auth-comparison strong').all_text_contents()==['1/17','1/2¹²⁸']
                    assert '10⁻³⁹' in page.locator('#authentication .auth-comparison').inner_text()
                    assert narrative['learning']['authCaveat'] in page.locator('#authentication .auth-comparison').inner_text()
                    device_svg='#assembly-device svg' if code in v2_codes else '#hero-device svg'
                    assert 'OPTICAL' not in page.locator(device_svg).first.text_content()
                    assert page.locator('html').get_attribute('dir')==('rtl' if code in {'ar','he','fa'} else 'ltr')
                    check_geometry(page,(engine,code,theme,width,'main'))
                    if code in {'ar','he','fa'}:
                        rtl_heading=page.locator('.v2-page-title h1' if code in v2_codes else '.hero h1')
                        assert rtl_heading.evaluate("(e)=>getComputedStyle(e).letterSpacing")=='normal'
                        assert page.locator('.chapter-body > p').first.evaluate("(e)=>getComputedStyle(e).textAlign") in {'start','right'}
                        for selector in ['#symbols','#calc table','.bit-row','.proof-grid','.reserve-units','.journey-steps','.domains','.endpoint-track','.entropy-map']:
                            element=page.locator(selector).first
                            assert element.count()==1,(code,selector)
                            assert element.evaluate("(e)=>getComputedStyle(e).direction")=='ltr',(code,selector)
                        assert page.locator('.auth-comparison strong').first.evaluate("(e)=>getComputedStyle(e).direction")=='ltr'
                        assert page.locator('#message').get_attribute('dir')=='auto'
                        assert page.locator('#key').get_attribute('dir')=='auto'
                        assert page.locator('#alternative').get_attribute('dir')=='auto'
                        if args.screenshots and width in {390,1280}:
                            args.screenshots.mkdir(parents=True,exist_ok=True)
                            page.screenshot(path=str(args.screenshots/f'{engine}-{code}-{theme}-{width}-hero.png'),animations='disabled')
                    if code not in v2_codes:
                        page.locator('#hero-inside').click()
                        assert page.locator('#hero-device').get_attribute('data-expanded')=='true'
                        page.locator('#hero-inside').click()
                        page.locator('#hero-side').click()
                        assert page.locator('#hero-device').get_attribute('data-view')=='side'
                        check_geometry(page,(engine,code,theme,width,'side'))
                        page.locator('#hero-side').click()
                        page.locator('#hero-rotation').evaluate("(e)=>{e.value=-90;e.dispatchEvent(new Event('input'))}")
                        assert page.locator('#hero-device').get_attribute('data-angle')=='-90'
                        page.locator('#hero-rotation').evaluate("(e)=>{e.value=32;e.dispatchEvent(new Event('input'))}")
                    page.locator('#alphabet-select').select_option('en')
                    page.locator('#message').fill('ABCDEF')
                    assert len(page.locator('#key').input_value())==6
                    assert len(page.locator('#alternative').input_value())==6
                    assert page.locator('#calc output').inner_text().strip()
                    page.locator('#operation').select_option('decrypt')
                    assert page.locator('#calc output').inner_text()=='ABCDEF'
                    page.locator('#alphabet-select').select_option('en')
                    assert page.locator('#alphabet-select').input_value()=='en'
                    page.locator('#alphabet-select').select_option('follow')
                    page.locator('#media-audio').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                    page.locator('[data-info="audio"]').click()
                    assert page.locator('dialog.field-help').is_visible()
                    assert page.locator('#field-help-body').inner_text().strip()
                    page.keyboard.press('Escape')
                    expect(page.locator('dialog.field-help')).not_to_be_visible()
                    page.locator('#media-audio').fill('16')
                    assert page.locator('#budget-result .budget-metrics').count()==1
                    check_geometry(page,(engine,code,theme,width,'calculator'))
                    if code=='fr':
                        assert any(unit in page.locator('#budget-result').inner_text() for unit in (' Go',' Mo',' ko',' o'))
                        assert ' Mo' in page.locator('#daily-reserves').text_content()
                    page.locator('#language').select_option('en')
                    assert page.locator('html').get_attribute('lang')=='en'
                    page.locator('#language').select_option('tr')
                    assert page.locator('html').get_attribute('lang')=='tr'
                    page.locator('#language').select_option(code)
                    assert page.locator('html').get_attribute('lang')==code
                    assert page.locator('.library-card').first.get_attribute('href')=='whitepaper/'+code+'/'
                    for kind in ['whitepaper','research','provisioning','technical-register']:
                        page.goto(urljoin(base,kind+'/'+code+'/'),wait_until='domcontentloaded')
                        assert page.locator('html').get_attribute('lang')==code
                        assert page.locator('html').get_attribute('dir')==('rtl' if code in {'ar','he','fa'} else 'ltr')
                        assert page.locator('link[rel=icon]').count()==1
                        icon_url=urljoin(page.url,page.locator('link[rel=icon]').get_attribute('href'))
                        assert icon_url==urljoin(base,'assets/icon.svg'),(code,kind,icon_url)
                        icon_response=page.request.get(icon_url)
                        assert icon_response.ok and 'viewBox="0 0 64 64"' in icon_response.text()
                        assert set(page.locator('#language option').evaluate_all('(es)=>es.map(e=>e.value)'))==expected_codes
                        assert page.locator('#footer .site-footer-grid').count()==1
                        assert page.locator('meta[name=robots][content="noindex,nofollow"]').count()==int(review)
                        check_geometry(page,(engine,code,theme,width,kind))
                        expected_alternates={'en','tr',*manifest['active'],'x-default'}
                        assert set(page.locator('link[rel=alternate][hreflang]').evaluate_all('(es)=>es.map(e=>e.hreflang)'))==expected_alternates
                        assert page.locator('link[rel=canonical]').get_attribute('href')=='https://tugrateng.com/otpphone/'+kind+'/'+code+'/'
                        assert page.locator('.reference-related a').count()==3
                        assert all('/'+code+'/' in href for href in page.locator('.reference-related a').evaluate_all('(es)=>es.map(e=>e.getAttribute("href"))'))
                        if kind=='technical-register':
                            assert page.locator('section[id^="register-"] article').count()==176
                            assert 'Original documentation ↗' not in page.locator('section[id^="register-"] article a').all_text_contents()
                            assert page.locator('main nav').first.get_attribute('aria-label')==ui['inline']['sections']
                            assert page.locator('#record-next').inner_text()==ui['inline']['next']
                            page.locator('#record-next').click()
                            assert page.locator('#record-page').inner_text().startswith('2 /')
                            page.locator('#record-search').fill('zzq-no-record-zzq')
                            assert page.locator('section[id^="register-"] article:visible').count()==0
                            page.locator('#record-clear').click()
                            assert page.locator('section[id^="register-"] article:visible').count()==8
                        else:
                            panels=page.locator('.document-section > details, .document-section .kdc-chapter-panel')
                            assert panels.count()>0
                            if kind=='provisioning':
                                assert page.locator('.kdc-chapter-panel').count()==9
                                assert page.locator('.kdc-contents').count()==1
                                expect(page.locator('.kdc-contents')).not_to_have_attribute('open', '')
                            page.locator('#document-expand').click()
                            expect(page.locator('.document-section > details:not([open]), .document-section .kdc-chapter-panel:not([open])')).to_have_count(0)
                            check_geometry(page,(engine,code,theme,width,kind,'expanded'))
                            page.locator('#document-expand').click()
                            expect(page.locator('.document-section > details[open], .document-section .kdc-chapter-panel[open]')).to_have_count(0)
                            if kind=='provisioning':
                                expect(page.locator('.kdc-contents')).not_to_have_attribute('open', '')
                        if kind=='whitepaper':
                            page.locator('#language').select_option('tr')
                            expect(page.locator('html')).to_have_attribute('lang','tr')
                            page.locator('#language').select_option(code)
                            expect(page.locator('html')).to_have_attribute('lang',code)
                assert not errors,errors
                ctx.close()
        browser.close()
print(', '.join(tested_codes)+' '+('review' if review else 'production')+' package checks passed across '+', '.join(engines)+', two themes and three viewports.')
