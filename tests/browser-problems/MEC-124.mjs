import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="rubber-hysteresis"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('開始');
  await slider.fill('0.5');await expect(out).toContainText('F = 8.00 N');await expect(out).toContainText('入力 = 0.40 J');
  const a=await player.locator('[data-rubber-point]').getAttribute('cy');
  await player.locator('[data-rubber-turn]').click();await expect(out).toContainText('入力 = 1.60 J');
  await slider.fill('1.5');await expect(out).toContainText('F = 4.00 N');await expect(out).toContainText('回収 = 1.00 J');
  expect(Number(await player.locator('[data-rubber-point]').getAttribute('cy'))).toBeGreaterThan(Number(a));
  await player.locator('[data-rubber-end]').click();await expect(out).toContainText('回収 = 1.20 J');await expect(out).toContainText('正味 = 0.40 J');
  const boxes=await player.evaluate(el=>{const r=el.querySelector('[data-rubber-device]').getBoundingClientRect(),c=el.querySelector('.controls').getBoundingClientRect();return {gap:c.top-r.bottom,span:c.bottom-r.top};});
  expect(boxes.gap).toBeLessThan(60);expect(boxes.span).toBeLessThan(550);
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await player.screenshot({path:info.outputPath('rubber-hysteresis-'+width+'.png')});
 }
 await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-rubber-device] svg')).toBeVisible();await expect(player.locator('[data-rubber-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
