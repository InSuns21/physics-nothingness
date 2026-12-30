import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {chromium} from '@playwright/test';

// fontconfig must resolve the real Japanese font, not an arbitrary fallback.
const family=execFileSync('fc-match',['-f','%{family}','Noto Sans CJK JP:lang=ja'],{encoding:'utf8'});
assert.ok(family.split(',').includes('Noto Sans CJK JP'),'Japanese Noto font missing: '+family);
const browser=await chromium.launch({timeout:15000});
try {
  const page=await browser.newPage();
  await page.setContent('<html lang="ja"><body><p id="probe" style="font-family: Noto Sans CJK JP, sans-serif">きょむ物理演習</p></body></html>');
  await page.evaluate(()=>document.fonts.ready);
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const {root}=await cdp.send('DOM.getDocument');
  const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#probe'});
  const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
  assert.ok(fonts.some(f=>f.familyName.includes('Noto Sans CJK JP')&&f.glyphCount>0),'Chromium did not render Japanese text with Noto: '+JSON.stringify(fonts));
  const png=await page.screenshot();
  assert.ok(png.length>100&&png.subarray(1,4).toString()==='PNG','Chromium screenshot failed');
  console.log('Verified Chromium '+browser.version()+' / '+family+' / Japanese glyph rendering');
} finally {
  await browser.close();
}
