#!/usr/bin/env python3
"""Optional real-browser checks against a running public site or local package.
Usage: python3 tests/narrative_browser.py https://tugrateng.com/otpphone/
Requires playwright and an installed Chromium browser.
"""
import sys
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright
base=sys.argv[1].rstrip('/')+'/'
sizes=[(320,568),(390,844),(768,1024),(1024,768),(1280,720),(1440,900),(1920,1080)]
with sync_playwright() as p:
    browser=p.chromium.launch()
    for lang in ['tr','en']:
        ctx=browser.new_context(locale=lang+'-'+('TR' if lang=='tr' else 'US'),color_scheme='dark')
        page=ctx.new_page()
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        for w,h in sizes:
            page.set_viewport_size({'width':w,'height':h})
            page.goto(base+'?lang='+lang,wait_until='domcontentloaded')
            page.locator('.chapter').first.wait_for()
            assert page.locator('html').get_attribute('lang')==lang
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (lang,w,'overflow')
            result=page.evaluate("""() => [...document.querySelectorAll('.chapter')].every(c=>{const left=c.getBoundingClientRect().left; return [...c.querySelectorAll('.chapter-heading,.chapter-body>h2,.chapter-body>p,.chapter-body>.instrument,.chapter-body>.device-explorer,.chapter-body>.flow,.chapter-body>.library')].every(e=>Math.abs(e.getBoundingClientRect().left-left)<2)})""")
            assert result,(lang,w,'rail mismatch')
            assert page.locator('#site-header').bounding_box()['width']<=w+1
            assert page.locator('#footer .site-footer-grid').count()==1
            assert page.locator('.library-card').count()==4
            assert page.locator('a[href*="research-explorer.html"]').count()==0
            page.locator('#hero-inside').click()
            assert page.locator('#hero-device').get_attribute('data-expanded')=='true'
        page.locator('#story-stages button').nth(2).click()
        assert page.locator('.story-graphic').get_attribute('data-stage')=='2'
        page.locator('#reserve-scenario').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
        page.locator('#reserve-scenario').select_option('rollback')
        page.locator('#reserve-steps button').nth(3).click()
        assert page.locator('#reserve-result .stopped').count()==1
        page.locator('#reserve-direction').select_option('1')
        assert page.locator('#reserve-result .reserve-pool.active').inner_text().startswith('B → A')
        for path in ['whitepaper/'+('tr/' if lang=='tr' else ''),'technical-register/'+('tr/' if lang=='tr' else ''),'research/'+lang+'/','provisioning/'+lang+'/']:
            page.set_viewport_size({'width':390,'height':844})
            page.goto(urljoin(base,path),wait_until='domcontentloaded')
            assert page.locator('#language option').count()==41,(path,'languages')
            assert page.locator('#footer .site-footer-grid').count()==1
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(path,'overflow')
            if path.startswith('technical-register'):
                assert page.locator('section[id^="register-"] article').count()==120
                assert page.locator('section[id^="register-"] article:visible').count()==8
                page.locator('#record-next').click()
                assert page.locator('#record-page').inner_text()=='2 / 15'
                page.locator('#record-search').fill('FORCEDENTRY')
                assert page.locator('section[id^="register-"] article:visible').count()>0
                assert page.locator('section[id^="register-"] article:visible').count()<120
        assert not errors,errors
        ctx.close()
    browser.close()
print('Narrative browser geometry, language, chrome and filter checks passed.')
