import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="cylinder-optical-trace"]'),rate=root.locator('[data-rate]'),time=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('溝 20.0 Hz');await expect(out).toContainText('光点 -1.000 mm');await expect(out).toContainText('検出範囲外');
  await time.fill('0.025');await expect(out).toContainText('検出範囲内');
  await rate.fill('6');await expect(out).toContainText('溝 30.0 Hz');await expect(time).toHaveValue('0');
  await rate.fill('2.4');await expect(out).toContainText('溝 12.0 Hz');await expect(out).toContainText('外乱 12 Hz');
  const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(ns=>ns.filter(n=>n.getClientRects().length).map(n=>({family:getComputedStyle(n).fontFamily,style:getComputedStyle(n).fontStyle,italic:n.classList.contains('svg-math-label')})));
  expect(labels.length).toBeGreaterThan(5);for(const l of labels){expect(l.family).toContain('Times New Roman');expect(l.style).toBe(l.italic?'italic':'normal');}
  await expect(root.locator('[data-spot]')).toBeVisible();await expect(root.locator('[data-groove-point]')).toBeVisible();
  await root.locator('[data-reset]').click();
  await root.screenshot({path:info.outputPath('mix107-animation-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('mix107-setup-'+width+'.png')});
 }
 await root.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(time).toBeHidden();await expect(rate).toBeHidden();await page.emulateMedia({media:'screen'});
}
