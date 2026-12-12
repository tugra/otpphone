#!/usr/bin/env python3
"""Check the visible first frame while the full application is deliberately held."""
import argparse
import asyncio
import json
from pathlib import Path
from playwright.async_api import async_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument('url')
parser.add_argument('--production',action='store_true')
parser.add_argument('--engine',choices=['chromium','firefox','webkit'],required=True)
args=parser.parse_args()
base=args.url.rstrip('/')+'/'
root=Path(__file__).resolve().parent.parent
manifest=json.loads((root/'localization/releases.json').read_text())
codes=['en','tr',*manifest['active'],*([] if args.production else manifest['review'])]
headings={'en':'A phone designed for private calls','tr':'Dinlenmeye karşı tasarlanan telefon'}
headings.update({c:json.loads((root/'localization'/f'{c}.json').read_text())['hero'] for c in codes[2:]})
v2_manifest=json.loads((root/'localization/v2/releases.json').read_text())
v2_codes=set(v2_manifest['active'] if args.production else v2_manifest['completed'])
v2_copy={c:json.loads((root/'localization/v2'/f'{c}.json').read_text()) for c in v2_codes}
for code in v2_codes:
    headings[code]=v2_copy[code]['hero']['headline']

async def check(browser,locale,expected,query='',stored=None,blocked_storage=False,fail=None):
    context=await browser.new_context(locale=locale,color_scheme='dark',reduced_motion='reduce',
                                      viewport={'width':390,'height':844})
    page=await context.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    if stored:
        await page.add_init_script(f"localStorage.setItem('otp-next-lang',{json.dumps(stored)});")
    if blocked_storage:
        await page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked storage')}});")
    await page.add_init_script("""(() => {
      window.otpFirstFrames=[];
      function frame(){
        const h=document.querySelector('main .hero h1');
        if(h && h.getClientRects().length && getComputedStyle(h).visibility==='visible' &&
            getComputedStyle(h).display!=='none'){
          if(window.otpFirstFrames.length<600)window.otpFirstFrames.push({lang:document.documentElement.lang,hero:h.textContent});
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();""")
    release=asyncio.Event()
    intercepted=asyncio.Event()
    async def hold(route):
        intercepted.set()
        await release.wait()
        if fail=='app': await route.abort()
        else: await route.continue_()
    async def abort(route):
        await route.abort()
    await page.route('**/app.js',hold)
    if fail=='locale':
        await page.route('**/locale-runtime.js',abort)
    try:
        await page.goto(base+query,wait_until='commit')
        await asyncio.wait_for(intercepted.wait(),15)
        await expect(page.locator('html')).to_have_attribute('data-otp-boot','shell')
        await expect(page.locator('html')).to_have_attribute('lang',expected)
        await expect(page.locator('html')).to_have_attribute('dir','rtl' if expected in {'ar','he','fa'} else 'ltr')
        await expect(page.locator('main .hero h1')).to_be_visible()
        await expect(page.locator('main .hero h1')).to_have_text(headings[expected])
        heading=headings[expected]
        assert await page.locator('#language').input_value()==expected
        assert set(await page.locator('#language option').evaluate_all('(es)=>es.map(e=>e.value)'))==set(codes)
        assert await page.locator('main .hero p a').count()==4
        assert await page.locator('#theme').is_disabled()
        assert await page.locator('html').get_attribute('data-theme')=='dark'
        await page.wait_for_function('window.otpFirstFrames?.length>=2')
        assert all(x=={'lang':expected,'hero':heading} for x in await page.evaluate('window.otpFirstFrames'))
        release.set()
        await page.wait_for_load_state('domcontentloaded')
        if fail:
            await expect(page.locator('main .hero h1')).to_have_text(heading)
            await expect(page.locator('html')).to_have_attribute('data-otp-boot','shell')
        else:
            await expect(page.locator('#hero-device')).to_be_visible()
            assert await page.locator('html').get_attribute('data-otp-boot') is None
            await expect(page.locator('#theme')).to_be_enabled()
            await expect(page.locator('#language')).to_have_value(expected)
            assert await page.locator('main .hero h1').inner_text()==heading
            assert (await page.locator('html').get_attribute('data-v2')=='true') == (expected in v2_codes)
        assert all(x=={'lang':expected,'hero':heading} for x in await page.evaluate('window.otpFirstFrames'))
        if not fail: assert not errors,errors
        print(f'first paint: {locale} -> {expected}, query={query!r}, stored={stored!r}, fail={fail!r}',flush=True)
    finally:
        release.set()
        await context.close()

async def main():
    async with async_playwright() as p:
        browser=await getattr(p,args.engine).launch()
        # Each released language, cold context, no query, actual device language.
        for code in codes:
            await check(browser,('nb-NO' if code=='no' else code),code)
        await check(browser,'tr-TR','en','?lang=en',stored='tr')
        await check(browser,'en-US','tr',stored='tr')
        await check(browser,'tr-TR','tr',query='?lang=invalid',blocked_storage=True)
        await check(browser,'eo','en')
        await check(browser,'tr-TR','tr',fail='app')
        if len(codes)>2:
            await check(browser,codes[-1],codes[-1],fail='locale')
        # No-JS HTML remains readable and indexable; no permanent hiding.
        context=await browser.new_context(java_script_enabled=False,locale='tr-TR')
        page=await context.new_page()
        await page.goto(base)
        await expect(page.locator('main .hero h1')).to_be_visible()
        assert await page.locator('html').get_attribute('data-otp-boot') is None
        await context.close()
        await browser.close()
    print('First visible frame, device locale, overrides, failed assets and no-JS fallback passed: '+args.engine)

asyncio.run(main())
