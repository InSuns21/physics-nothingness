import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="thermocouple-circuit"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 async function typography(){
  const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
  const scripts=await page.locator('svg .svg-math-label > tspan[baseline-shift="sub"]').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({text:n.textContent,dy:n.getStartPositionOfChar(0).y-n.parentElement.getStartPositionOfChar(0).y,smaller:parseFloat(getComputedStyle(n).fontSize)<parseFloat(getComputedStyle(n.parentElement).fontSize),upright:getComputedStyle(n).fontStyle==='normal'})));expect(scripts.length).toBeGreaterThanOrEqual(2);for(const d of scripts){expect(d.dy).toBeGreaterThan(0);expect(d.smaller).toBe(true);expect(d.upright).toBe(true);}
 }
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('端子 0.10 mV');await expect(out).toContainText('内部発熱 0.855 μW');
  await slider.fill('15');await expect(out).toContainText('端子 0.00 mV');await expect(out).toContainText('I₁ 0.60 mA');await expect(root.locator('[data-current="load"]')).toHaveAttribute('data-direction','zero');
  await root.locator('[data-load]').selectOption('open');await expect(out).toContainText('内部発熱 1.080 μW');
  await slider.fill('30');await expect(out).toContainText('端子 -0.40 mV');await expect(root.locator('[data-current="load"]')).toHaveAttribute('data-direction','zero');
  await root.locator('[data-load]').selectOption('2');await expect(out).toContainText('端子 -0.30 mV');await expect(root.locator('[data-current="load"]')).toHaveAttribute('data-direction','up');
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await typography();const figs=page.locator('svg[aria-label*="二つの熱電対の等価起電力"],svg[aria-label*="温度差0から30 K"]');expect(await figs.count()).toBe(2);for(let j=0;j<2;j++)await figs.nth(j).screenshot({path:info.outputPath('mix105-figure-'+j+'-'+width+'.png')});
  await root.screenshot({path:info.outputPath('thermocouple-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(10);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await typography();await page.emulateMedia({media:'screen'});
}
