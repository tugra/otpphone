#!/usr/bin/env python3
"""Non-published review package smoke tests; German activation remains blocked."""
import sys
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright
base=sys.argv[1].rstrip('/')+'/'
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
                assert page.locator('#language option').count()==3
                assert page.locator('meta[name=robots]').get_attribute('content')=='noindex,nofollow'
                assert page.locator('#alphabet-select option').count()==43
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
                assert page.locator('.library-card').first.get_attribute('href')=='whitepaper/de/'
                for kind in ['whitepaper','research','provisioning','technical-register']:
                    page.goto(urljoin(base,kind+'/de/'),wait_until='domcontentloaded')
                    assert page.locator('html').get_attribute('lang')=='de'
                    assert page.locator('#language option').count()==3
                    assert page.locator('#footer .site-footer-grid').count()==1
                    assert page.locator('meta[name=robots]').get_attribute('content')=='noindex,nofollow'
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(engine,theme,width,kind)
                    if kind=='technical-register':
                        assert page.locator('section[id^="register-"] article').count()==155
                        assert page.locator('#record-next').inner_text()=='Weiter'
                    else:
                        assert page.locator('.document-section details').count()>0
            assert not errors,errors
            ctx.close()
        browser.close()
print('German review-package smoke checks passed across three engines, two themes and three viewports.')
