// LOCAL ONLY: checks desktop/mobile, keyboard, failures and unavailable providers.
// node submissions/identity-browser-check.mjs <Playwright module> [localhost origin]
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)(process.argv[2]||'playwright');
const base=process.argv[3]||'http://127.0.0.1:8777';
if(!['127.0.0.1','localhost'].includes(new URL(base).hostname))throw new Error('Only isolated localhost previews are allowed');
const out=fileURLToPath(new URL('../.wrangler/identity-shots/',import.meta.url));mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,channel:'chrome'}),errors=[],checks=[];
try {
  const context=await browser.newContext(),page=await context.newPage();
  await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused/.test(m.text()))errors.push(m.text())});
  async function state(data){await context.request.post(base+'/fixture/state',{data});}
  async function overflow(){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');}
  for(const [name,width,height] of [['desktop',1440,1000],['mobile',390,844]]) {
    await page.setViewportSize({width,height});await state({signedOut:true,microsoft:true});await page.goto(base+'/partners');await page.locator('#welcome').waitFor({state:'visible'});
    assert.equal(await page.locator('#google').getAttribute('href'),'/partner-auth/login');assert.equal(await page.locator('#microsoft').getAttribute('href'),'/partner-auth/microsoft/login');await overflow();await page.screenshot({path:out+name+'-login.png',fullPage:true});
    await page.locator('#google').focus();await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'microsoft');
    assert.notEqual(await page.locator('#microsoft').evaluate(el=>getComputedStyle(el).outlineStyle),'none');
    await state({signedOut:false,microsoft:true});await page.goto(base+'/partner-security');await page.locator('#identities .session').waitFor();assert.equal(await page.locator('#identity-source').inputValue(),'identity-u1');assert.equal(await page.getByRole('button',{name:'解绑 Google'}).isDisabled(),true);assert.equal(await page.getByRole('button',{name:'绑定 Microsoft',exact:true}).isEnabled(),true);await overflow();await page.screenshot({path:out+name+'-security.png',fullPage:true});
    await page.locator('#identity-source').focus();await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.textContent),'绑定 Google');checks.push(name+' login/security/keyboard');
  }
  await state({signedOut:true,microsoft:false});await page.goto(base+'/partners');await page.locator('#welcome').waitFor({state:'visible'});assert.equal(await page.locator('#microsoft').getAttribute('href'),null);assert.equal(await page.locator('#microsoft').getAttribute('aria-disabled'),'true');assert.match(await page.locator('#provider-status').innerText(),/尚未配置/);assert.ok(await page.locator('#google').getAttribute('href'));
  await state({signedOut:false,microsoft:false});await page.goto(base+'/partner-security');await page.locator('#identities .session').waitFor();assert.equal(await page.getByRole('button',{name:'绑定 Microsoft（暂未开放）'}).isDisabled(),true);
  await state({signedOut:false,microsoft:true,failIdentities:true});await page.goto(base+'/partner-security');await page.locator('#identity-retry').waitFor({state:'visible'});await page.locator('#sessions .session').waitFor();assert.equal(await page.locator('#all').isEnabled(),true);assert.match(await page.locator('#identity-feedback').innerText(),/暂时不可用/);await overflow();await page.screenshot({path:out+'mobile-failure.png',fullPage:true});
  await state({signedOut:false,microsoft:true});await page.locator('#identity-retry').click();await page.locator('#identities .session').waitFor();assert.equal(await page.locator('#identity-retry').isHidden(),true);
  // Keyboard activation must submit the exact source identity and target provider.
  const sent=page.waitForRequest(r=>r.url().endsWith('/identities/start')&&r.method()==='POST');await page.getByRole('button',{name:'绑定 Microsoft',exact:true}).focus();await page.keyboard.press('Enter');const request=await sent;assert.deepEqual(request.postDataJSON(),{action:'bind',provider:'microsoft',sourceIdentity:'identity-u1'});
  checks.push('unconfigured/error/retry/keyboard-submit');assert.deepEqual(errors,[]);
  console.log(JSON.stringify({ok:true,checks,screenshots:out,consoleErrors:errors.length}));
}finally{await browser.close();}
