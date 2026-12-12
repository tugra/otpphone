#!/usr/bin/env python3
"""Exercise actual computed palette and native color scheme, including touch input."""
import argparse
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright, expect
parser=argparse.ArgumentParser()
parser.add_argument('url')
parser.add_argument('--engine',action='append',choices=['chromium','firefox','webkit'])
args=parser.parse_args()
engines=args.engine or ['chromium','firefox','webkit']
base=args.url.rstrip('/')+'/'
def palette(page,mode):
    expect(page.locator('html')).to_have_attribute('data-theme',mode)
    result=page.evaluate("""() => {
      const root=getComputedStyle(document.documentElement), body=getComputedStyle(document.body);
      return {scheme:root.colorScheme, bg:body.backgroundColor, text:body.color,
        header:getComputedStyle(document.querySelector('#site-header')).backgroundColor,
        surface:root.getPropertyValue('--surface').trim(),
        meta:document.querySelector('meta[name="color-scheme"]').content};
    }""")
    toggle=page.locator('#theme').bounding_box()
    assert abs(toggle['width']-toggle['height'])<1,('theme shape',toggle)
    assert page.locator('#theme').evaluate("e=>getComputedStyle(e,'::before').maskImage")!='none'
    assert page.locator('#language').evaluate("e=>getComputedStyle(e).appearance")=='none'
    assert page.evaluate("getComputedStyle(document.documentElement).overscrollBehavior")=='none'
    light=mode=='light'
    assert result['bg']==('rgb(244, 244, 242)' if light else 'rgb(21, 23, 26)'),result
    assert result['header']==result['bg'],result
    assert result['text']==('rgb(36, 39, 43)' if light else 'rgb(231, 232, 233)'),result
    assert result['surface']==('#eceef0' if light else '#202327'),result
    assert ('light' in result['scheme'] and 'dark' not in result['scheme']) if light else result['scheme']=='dark',result
    assert result['meta']==('only light' if light else 'dark'),result
    assert page.locator('#theme').get_attribute('aria-pressed')==('false' if light else 'true')
with sync_playwright() as p:
    for name in engines:
        browser=getattr(p,name).launch()
        for width,height,touch in [(320,568,True),(390,844,True),(1280,720,False)]:
            ctx=browser.new_context(viewport={'width':width,'height':height},has_touch=touch,color_scheme='dark',reduced_motion='reduce')
            page=ctx.new_page()
            page.goto(base+'?lang=tr',wait_until='domcontentloaded')
            palette(page,'dark')
            toggle=page.locator('#theme')
            (toggle.tap if touch else toggle.click)()
            palette(page,'light')
            page.reload(wait_until='domcontentloaded')
            palette(page,'light')
            page.locator('#language').select_option('en')
            palette(page,'light')
            for path in ['whitepaper/','research/en/','provisioning/en/','technical-register/']:
                page.goto(urljoin(base,path),wait_until='domcontentloaded')
                palette(page,'light')
            page.locator('#theme').click()
            palette(page,'dark')
            page.locator('#theme-system').click()
            palette(page,'dark')
            page.emulate_media(color_scheme='light')
            palette(page,'light')
            page.locator('#theme').click()
            palette(page,'dark')
            page.emulate_media(color_scheme='dark')
            palette(page,'dark')
            page.emulate_media(color_scheme='light')
            palette(page,'dark')
            ctx.close()
        browser.close()
print('Computed palette, manual override, touch, persistence and system reset verified in '+', '.join(engines)+'.')
