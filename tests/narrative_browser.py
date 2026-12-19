#!/usr/bin/env python3
"""Real-browser regression checks on the packaged site. No production credentials or writes."""
import argparse
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.sync_api import sync_playwright, expect
parser=argparse.ArgumentParser()
parser.add_argument('url')
parser.add_argument('--engine',action='append',choices=['chromium','firefox','webkit'])
parser.add_argument('--screenshots',type=Path)
args=parser.parse_args()
base=args.url.rstrip('/')+'/'
sizes=[(320,568),(390,844),(768,1024),(1024,768),(1280,720),(1440,900),(1920,1080),(844,390),(2560,1440),(3840,2160)]
def check_geometry(page, context):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (context,'horizontal overflow')
    assert page.locator('#site-header').bounding_box()['width'] <= page.viewport_size['width']+1, (context,'header overflow')
def screenshot(page,name):
    if args.screenshots:
        args.screenshots.mkdir(parents=True,exist_ok=True)
        page.screenshot(path=str(args.screenshots/(name+'.png')),animations='disabled')
import json
from pathlib import Path
active_codes=['en','tr']+json.loads((Path(__file__).resolve().parent.parent/'localization/releases.json').read_text())['active']
checks=0
with sync_playwright() as p:
    for engine in args.engine or ['chromium']:
        browser=getattr(p,engine).launch()
        for lang in ['tr','en']:
            for theme in ['light','dark']:
                ctx=browser.new_context(locale=lang+'-'+('TR' if lang=='tr' else 'US'),color_scheme=theme,reduced_motion='reduce')
                page=ctx.new_page()
                errors=[]
                page.on('pageerror',lambda e: errors.append(str(e)))
                name=engine+'-'+lang+'-'+theme
                try:
                    page.set_viewport_size({'width':390,'height':844})
                    page.goto(base,wait_until='domcontentloaded')
                    page.locator('.chapter').first.wait_for()
                    assert page.locator('html').get_attribute('lang')==lang,(name,'browser language')
                    assert page.locator('html').get_attribute('data-theme')==theme,(name,'theme')
                    assert page.locator('html').get_attribute('data-v2')=='true'
                    v2=page.evaluate('c=>window.OTPV2Copy[c]',lang)
                    assert page.locator('.hero h1').inner_text()==v2['hero']['headline']
                    assert page.locator('.library-card').count()==7
                    assert page.locator('#nav').get_attribute('aria-label')==page.evaluate('c=>window.OTPShared.inline(c).navigation',lang)
                    assert page.locator('#hero-device').get_attribute('data-expanded')=='false'
                    assert page.locator('#hero-inside').get_attribute('aria-pressed')=='false'
                    page.locator('#hero-inside').click()
                    assert page.locator('#hero-device').get_attribute('data-expanded')=='true'
                    page.locator('#hero-inside').click()
                    assert page.locator('#hero-device').get_attribute('data-expanded')=='false'
                    page.locator('#hero-side').click()
                    assert page.locator('#hero-device').get_attribute('data-view')=='side'
                    assert page.locator('#hero-device .device-side-legend li:visible').count()==6
                    page.locator('#hero-side').click()
                    assert page.locator('#hero-device').get_attribute('data-view')=='exterior'
                    page.locator('#hero-rotation').evaluate("(e)=>{e.value=-90;e.dispatchEvent(new Event('input'))}")
                    assert page.locator('#hero-device').get_attribute('data-angle')=='-90'
                    page.locator('#hero-rotation').evaluate("(e)=>{e.value=32;e.dispatchEvent(new Event('input'))}")
                    assert page.evaluate("getComputedStyle(document.documentElement).scrollBehavior")=='auto'
                    screenshot(page,name+'-v2-home')
                    page.locator('#skip').focus()
                    page.keyboard.press('Enter')
                    assert page.locator('#main').evaluate('(e)=>e===document.activeElement')
                    for w,h in sizes:
                        page.set_viewport_size({'width':w,'height':h})
                        page.goto(base+'?lang='+lang+'&view=engineering',wait_until='domcontentloaded')
                        page.locator('.chapter').first.wait_for()
                        check_geometry(page,(name,w,h))
                        result=page.evaluate("""() => [...document.querySelectorAll('.chapter')].every(c=>{const left=c.getBoundingClientRect().left; return [...c.querySelectorAll('.chapter-heading,.chapter-body>h2,.chapter-body>p,.chapter-body>.instrument,.chapter-body>.device-explorer,.chapter-body>.flow,.chapter-body>.library')].filter(e=>e.getClientRects().length).every(e=>Math.abs(e.getBoundingClientRect().left-left)<2)})""")
                        assert result,(name,w,'rail mismatch')
                        assert page.locator('#footer .site-footer-grid').count()==1
                        assert page.locator('.library-card').count()==7
                        assert page.locator('#authentication .auth-comparison').is_visible()
                        assert page.locator('#authentication .auth-comparison strong').all_text_contents()==['1/17','1/2¹²⁸']
                        assert '10⁻³⁹' in page.locator('#authentication .auth-comparison').inner_text()
                        assert page.locator('a[href*="research-explorer.html"]').count()==0
                        assert page.locator('.interface-labels li').count()==6
                        assert page.locator('.pairing-art').count()==1
                        assert page.locator('.v2-page-title h1').is_visible()
                        assert page.locator('#symbols').evaluate("""e=>{const a=e.getBoundingClientRect();return e.scrollHeight<=e.clientHeight+1 && [...e.children].every(b=>b.getBoundingClientRect().bottom<=a.bottom+1)}"""),(name,w,'alphabet clipped')
                        if (w,h) in [(390,844),(1280,720),(768,1024)]:
                            page.evaluate('scrollTo(0,0)')
                            screenshot(page,name+'-hero-'+str(w))
                        checks+=1
                    page.set_viewport_size({'width':390,'height':844})
                    assert page.locator('#assembly-side').count()==0
                    page.locator('[data-layer-select="0"]').click()
                    assert page.locator('#assembly-device').get_attribute('data-focus')=='face'
                    assert page.locator('#assembly-device [data-layer="red"]').evaluate("(e)=>getComputedStyle(e).display")=='none'
                    assert page.locator('#assembly-device [data-layer="face"]').evaluate("(e)=>getComputedStyle(e).display")!='none'
                    page.locator('[data-layer-select="0"]').click()
                    page.locator('#assembly-rotation').evaluate("(e)=>{e.value=145;e.dispatchEvent(new Event('input'))}")
                    assert page.locator('#assembly-device').get_attribute('data-angle')=='145'
                    page.locator('#assembly-rotation').evaluate("(e)=>{e.value=32;e.dispatchEvent(new Event('input'))}")
                    page.locator('#generate-start').click()
                    assert page.locator('#generation-phone').get_attribute('data-state')=='1'
                    assert page.locator('#generate-start').is_disabled()
                    page.locator('#generate-reset').click()
                    page.locator('.generation-faults summary').click()
                    page.locator('#generate-fault').click()
                    assert page.locator('#generation-phone').get_attribute('data-state')=='2'
                    assert page.locator('#generation-chain [data-status="blocked"]').count()==1
                    assert page.locator('#generate-start').is_disabled()
                    page.locator('#generate-reset').click()
                    page.locator('#generate-storage-fault').click()
                    assert page.locator('#generation-phone').get_attribute('data-state')=='3'
                    page.locator('#generate-reset').click()
                    assert page.locator('#generation-phone').get_attribute('data-state')=='0'
                    page.locator('#gen-rate').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                    page.locator('#gen-rate').select_option('10')
                    assert page.locator('#generation-budget .budget-metrics > div').count()==4
                    check_geometry(page,(name,'generation'))
                    screenshot(page,name+'-generation')
                    page.locator('#daily-contacts').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                    assert page.locator('#daily-contacts button span:last-child').all_text_contents()==['Bob','Carol','Dave']
                    first=page.locator('#daily-reserves article').nth(0)
                    other=page.locator('#daily-reserves article').nth(1)
                    old=int(first.get_attribute('data-out'))
                    untouched=other.get_attribute('data-out')
                    page.locator('#daily-actions button').nth(0).click()
                    assert int(first.get_attribute('data-out'))==old-516
                    assert other.get_attribute('data-out')==untouched
                    page.locator('#daily-contacts button').nth(2).click()
                    page.locator('#daily-actions button').nth(0).click()
                    assert page.locator('#daily-status').get_attribute('data-result')=='blocked'
                    assert page.locator('#daily-reserves article').nth(2).get_attribute('data-out')=='400'
                    page.locator('#daily-reset').click()
                    assert first.get_attribute('data-out')==str(old)
                    check_geometry(page,(name,'daily'))
                    screenshot(page,name+'-daily')
                    assert page.locator('#story-stages').count()==0
                    assert page.locator('.story-graphic').count()==0
                    term=page.locator('#why [data-term="zero-click"]').first
                    term.focus()
                    page.keyboard.press('Enter')
                    assert page.locator('dialog.field-help').is_visible()
                    assert page.locator('#field-help-body').inner_text().strip()
                    page.keyboard.press('Escape')
                    assert term.evaluate('(e)=>e===document.activeElement')
                    page.locator('#message').fill('ABCDEF')
                    assert len(page.locator('#key').input_value())==6
                    assert len(page.locator('#alternative').input_value())==6
                    page.locator('#media-audio').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                    for viewport in (390, 1280):
                        page.set_viewport_size({'width':viewport,'height':844})
                        for trigger in page.locator('.info-label .field-info:visible').all():
                            assert trigger.get_attribute('aria-haspopup')=='dialog'
                            assert trigger.get_attribute('aria-controls')=='field-help'
                            assert trigger.locator('svg[aria-hidden="true"]').count()==1
                            box=trigger.bounding_box()
                            label=trigger.locator('xpath=preceding-sibling::label').bounding_box()
                            assert box['width']>=32 and box['height']>=32,(name,viewport,'help target',box,trigger.get_attribute('data-info'))
                            assert 0<=box['x']-label['x']-label['width']<=8,(name,viewport,'help icon detached')
                            assert abs(box['y']+box['height']/2-label['y']-label['height']/2)<=2,(name,viewport,'help alignment')
                        page.locator('#media-mode').scroll_into_view_if_needed()
                        check_geometry(page,(name,viewport,'help controls'))
                        screenshot(page,name+'-calculator-'+str(viewport))
                    page.set_viewport_size({'width':390,'height':844})
                    audio_help=page.locator('[data-info="audio"]')
                    audio_help.focus()
                    page.keyboard.press('Enter')
                    assert page.locator('dialog.field-help').is_visible()
                    assert page.locator('#field-help-body').inner_text().strip()
                    assert page.locator('dialog.field-help button').evaluate('(e)=>e===document.activeElement')
                    page.keyboard.press('Escape')
                    assert not page.locator('dialog.field-help').is_visible()
                    assert audio_help.evaluate('(e)=>e===document.activeElement')
                    audio_help.click()
                    page.locator('dialog.field-help button').click()
                    assert not page.locator('dialog.field-help').is_visible()
                    assert audio_help.evaluate('(e)=>e===document.activeElement')
                    audio=page.locator('#media-audio')
                    audio.click()
                    expect(audio).to_be_focused()
                    audio.fill('')
                    expect(audio).to_have_value('')
                    expect(audio).to_be_focused()
                    assert page.locator('#budget-result .budget-metrics').count()==0,(name,'empty active audio')
                    page.locator('#media-mode').select_option('text')
                    assert page.locator('#budget-result .budget-metrics').count()==1
                    assert page.locator('#pair-network .pair-graph').count()==1
                    page.locator('#media-mode').select_option('voice')
                    assert page.locator('#media-audio').input_value()=='',(name,'audio value changed on mode switch')
                    assert page.locator('#budget-result .budget-metrics').count()==0
                    assert page.locator('#pair-network .pair-graph').count()==1
                    page.locator('#media-audio').fill('16')
                    assert page.locator('#budget-result .budget-metrics').count()==1
                    page.locator('#gen-rate').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                    page.locator('[data-info="genRate"]').click()
                    assert page.locator('dialog.field-help').is_visible()
                    page.keyboard.press('Escape')
                    page.locator('#reserve-scenario').locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                    page.locator('#reserve-scenario').select_option('rollback')
                    page.locator('#reserve-steps button').nth(3).click()
                    assert page.locator('#reserve-result .stopped').count()==1
                    page.locator('#reserve-direction').select_option('1')
                    assert page.locator('#reserve-result .reserve-pool.active').inner_text().startswith('Bob → Alice')
                    for path in ['whitepaper/'+('tr/' if lang=='tr' else ''),'technical-register/'+('tr/' if lang=='tr' else ''),'research/'+lang+'/','provisioning/'+lang+'/']:
                        page.goto(urljoin(base,path),wait_until='domcontentloaded')
                        assert page.locator('html').get_attribute('lang')==lang
                        assert set(page.locator('#language option').evaluate_all('(es)=>es.map(e=>e.value)'))==set(active_codes),(path,'languages')
                        assert page.locator('#footer .site-footer-grid').count()==1
                        check_geometry(page,(name,path))
                        if path.startswith('technical-register'):
                            assert page.locator('section[id^="register-"] article').count()==176
                            visible_records=page.locator('section[id^="register-"] article:visible')
                            assert visible_records.count()==8
                            first_page=visible_records.locator('summary').all_text_contents()
                            expect(page.locator('#record-page')).to_have_text('1 / 22')
                            page.locator('#record-next').click()
                            expect(page.locator('#record-page')).to_have_text('2 / 22')
                            assert visible_records.count()==8
                            assert visible_records.locator('summary').all_text_contents()!=first_page
                            page.locator('#record-prev').click()
                            expect(page.locator('#record-page')).to_have_text('1 / 22')
                            assert visible_records.locator('summary').all_text_contents()==first_page
                            page.locator('#record-search').fill('FORCEDENTRY')
                            assert 0<page.locator('section[id^="register-"] article:visible').count()<176
                        else:
                            assert page.locator('.document-section details').count()>0,(path,'document sections')
                        assert page.locator('.reference-related a').count()==3
                        if path.startswith(('whitepaper','provisioning')):
                            destination='../../research/'+lang+'/#verification-plan' if path!='whitepaper/' else '../research/en/#verification-plan'
                            link=page.locator('main a[href="'+destination+'"]')
                            assert link.count()==1,(name,path,'verification link')
                            assert page.locator('.document-toc a').count()==(7 if path.startswith('provisioning') else 15),(name,path,'complete contents')
                            link.locator('xpath=ancestor::details[1]').evaluate('(e)=>e.open=true')
                            assert link.is_visible()
                        if path.startswith('whitepaper'):
                            assert page.locator('.paper-equation').count()==1
                            assert page.locator('.paper-contents .document-toc a').count()>10
                            page.locator('#document-expand').click()
                            assert page.locator('.document-section details:not([open])').count()==0
                        elif path.startswith('research'):
                            assert page.locator('.threat-matrix article').count()==5
                            page.locator('.document-toc a[href="#comparison"]').click()
                            assert page.locator('#comparison .protocol-row:visible').count()==13
                            check_geometry(page,(name,'protocol-comparison'))
                            screenshot(page,name+'-protocol-comparison')
                            page.locator('.document-toc a[href="#verification-plan"]').click()
                            assert page.locator('#verification-plan details').get_attribute('open') is not None
                            assert page.locator('#verification-plan [data-gate]').count()==6
                            assert page.locator('#verification-plan [data-gate]:visible').count()==6
                            assert page.locator('#verification-plan [data-scenario]:visible').count()==6
                            check_geometry(page,(name,'verification-plan'))
                            screenshot(page,name+'-verification')
                            overview=page.locator('.security-overview .reading-overview-panel')
                            if overview.get_attribute('open') is None:
                                overview.locator('summary').click()
                            expect(page.locator('.threat-title a').last).to_be_visible()
                            page.locator('.threat-title a').last.click()
                            assert page.locator('#limitations details').get_attribute('open') is not None
                        elif path.startswith('provisioning'):
                            assert page.locator('.provision-timeline li').count()==4
                            overview=page.locator('.provision-overview .reading-overview-panel')
                            if overview.get_attribute('open') is None:
                                overview.locator('summary').click()
                            expect(page.locator('.provision-timeline a').nth(2)).to_be_visible()
                            page.locator('.provision-timeline a').nth(2).click()
                            assert page.locator('#topic-2 details').get_attribute('open') is not None
                        else:
                            assert page.locator('.register-stats strong').first.inner_text()=='176'
                            page.locator('#record-clear').click()
                            assert page.locator('section[id^="register-"] article:visible').count()==8
                            page.locator('.register-categories a').last.click()
                            assert page.locator('#record-filter').input_value()=='4'
                        check_geometry(page,(name,path,'expanded'))
                        screenshot(page,name+'-'+path.strip('/').replace('/','-'))
                        checks+=1
                    assert not errors,errors
                except Exception:
                    screenshot(page,name+'-failure')
                    raise
                finally:
                    ctx.close()
        browser.close()
print(f'{checks} real browser viewport/page checks passed (plus interaction assertions).')
