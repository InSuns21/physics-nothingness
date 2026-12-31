import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="microscopic-thermopower"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 async function typography(){
  const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
  const scripts=await page.locator('svg .svg-math-label > tspan[baseline-shift="sub"]').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({text:n.textContent,dy:n.getStartPositionOfChar(0).y-n.parentElement.getStartPositionOfChar(0).y,smaller:parseFloat(getComputedStyle(n).fontSize)<parseFloat(getComputedStyle(n.parentElement).fontSize),upright:getComputedStyle(n).fontStyle==='normal'})));expect(scripts.length).toBeGreaterThanOrEqual(2);for(const d of scripts){expect(d.dy).toBeGreaterThan(0);expect(d.smaller).toBe(true);expect(d.upright).toBe(true);}
 }
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('古典電圧 517.5 μV');await expect(out).toContainText('0.01961 Pa');
  await slider.fill('0');await expect(out).toContainText('定常圧力差 0.00000 Pa');await expect(out).toContainText('古典電圧 0.0 μV');
  await slider.fill('24');await expect(out).toContainText('古典電圧 1035.0 μV');await expect(out).toContainText('10.40 μV');
  await expect(root.locator('[data-classical-point]')).toBeVisible();
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await typography();const figs=page.locator('svg[aria-label*="左の低温容器と右の高温容器"],svg[aria-label*="左が低温、右が高温"],svg[aria-label*="開放金属棒の左端が負"]');expect(await figs.count()).toBe(3);for(let j=0;j<3;j++)await figs.nth(j).screenshot({path:info.outputPath('mix106-figure-'+j+'-'+width+'.png')});
  await root.screenshot({path:info.outputPath('microscopic-thermopower-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(12);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await typography();await page.emulateMedia({media:'screen'});
}
