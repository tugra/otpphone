#!/usr/bin/env python3
"""German release and review package browser checks."""
import sys
from urllib.parse import urljoin
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
base=sys.argv[1].rstrip('/')+'/'
manifest=json.loads((Path(__file__).resolve().parent.parent/'localization/releases.json').read_text())
review='--production' not in sys.argv[2:]
expected_codes={'en','tr',*manifest['active'],*(manifest['review'] if review else [])}
assert 'de' in expected_codes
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
    for engine in ['chromium','firefox','webkit']:
        browser=getattr(p,engine).launch()
        for theme in ['light','dark']:
            ctx=browser.new_context(locale='de-DE',color_scheme=theme,reduced_motion='reduce')
            page=ctx.new_page()
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)))
            for width,height in [(320,568),(390,844),(1280,720)]:
                page.set_viewport_size({'width':width,'height':height})
                page.goto(base+'?lang=de',wait_until='domcontentloaded')
                assert page.locator('html').get_attribute('lang')=='de'
                assert page.locator('.hero h1').inner_text()=='Ein Telefon für private Gespräche'
                assert set(page.locator('#language option').evaluate_all('(es)=>es.map(e=>e.value)'))==expected_codes
                assert page.locator('meta[name=robots][content="noindex,nofollow"]').count()==int(review)
                assert page.locator('#alphabet-select option').count()==43
                assert page.locator('#authentication .auth-comparison').is_visible()
                assert page.locator('#authentication .auth-comparison strong').all_text_contents()==['1/17','1/2¹²⁸']
                assert '10⁻³⁹' in page.locator('#authentication .auth-comparison').inner_text()
                assert 'OPTICAL' not in page.locator('#hero-device svg').first.text_content()
                assert page.locator('html').get_attribute('dir')=='ltr'
                check_geometry(page,(engine,theme,width,'main'))
                page.locator('#hero-inside').click()
                assert page.locator('#hero-device').get_attribute('data-expanded')=='true'
                page.locator('#hero-inside').click()
                page.locator('#hero-side').click()
                assert page.locator('#hero-device').get_attribute('data-view')=='side'
                check_geometry(page,(engine,theme,width,'side'))
                page.locator('#hero-side').click()
                page.locator('#hero-rotation').evaluate("(e)=>{e.value=-90;e.dispatchEvent(new Event('input'))}")
                assert page.locator('#hero-device').get_attribute('data-angle')=='-90'
                page.locator('#hero-rotation').evaluate("(e)=>{e.value=32;e.dispatchEvent(new Event('input'))}")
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
                check_geometry(page,(engine,theme,width,'calculator'))
                page.locator('#language').select_option('en')
                assert page.locator('html').get_attribute('lang')=='en'
                page.locator('#language').select_option('tr')
                assert page.locator('html').get_attribute('lang')=='tr'
                page.locator('#language').select_option('de')
                assert page.locator('html').get_attribute('lang')=='de'
                assert page.locator('.library-card').first.get_attribute('href')=='whitepaper/de/'
                for kind in ['whitepaper','research','provisioning','technical-register']:
                    page.goto(urljoin(base,kind+'/de/'),wait_until='domcontentloaded')
                    assert page.locator('html').get_attribute('lang')=='de'
                    assert set(page.locator('#language option').evaluate_all('(es)=>es.map(e=>e.value)'))==expected_codes
                    assert page.locator('#footer .site-footer-grid').count()==1
                    assert page.locator('meta[name=robots][content="noindex,nofollow"]').count()==int(review)
                    check_geometry(page,(engine,theme,width,kind))
                    expected_alternates={'en','tr',*manifest['active'],'x-default'}
                    assert set(page.locator('link[rel=alternate][hreflang]').evaluate_all('(es)=>es.map(e=>e.hreflang)'))==expected_alternates
                    assert page.locator('link[rel=canonical]').get_attribute('href')=='https://tugrateng.com/otpphone/'+kind+'/de/'
                    assert page.locator('.reference-related a').count()==3
                    assert all('/de/' in href for href in page.locator('.reference-related a').evaluate_all('(es)=>es.map(e=>e.getAttribute("href"))'))
                    if kind=='technical-register':
                        assert page.locator('section[id^="register-"] article').count()==155
                        assert page.locator('#record-next').inner_text()=='Weiter'
                        page.locator('#record-next').click()
                        assert page.locator('#record-page').inner_text().startswith('2 /')
                        page.locator('#record-search').fill('zzq-no-record-zzq')
                        assert page.locator('section[id^="register-"] article:visible').count()==0
                        page.locator('#record-clear').click()
                        assert page.locator('section[id^="register-"] article:visible').count()==8
                    else:
                        assert page.locator('.document-section details').count()>0
                        page.locator('#document-expand').click()
                        assert page.locator('.document-section details:not([open])').count()==0
                        check_geometry(page,(engine,theme,width,kind,'expanded'))
                        page.locator('#document-expand').click()
                        assert page.locator('.document-section details[open]').count()==0
                    if kind=='whitepaper':
                        page.locator('#language').select_option('tr')
                        expect(page.locator('html')).to_have_attribute('lang','tr')
                        page.locator('#language').select_option('de')
                        expect(page.locator('html')).to_have_attribute('lang','de')
            assert not errors,errors
            ctx.close()
        browser.close()
print('German '+('review' if review else 'production')+' package checks passed across three engines, two themes and three viewports.')
