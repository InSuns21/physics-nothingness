import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="three-impact-buffers"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
  await expect(page.locator('#answer-3')).not.toContainText('最大荷重');
  await expect(player.locator('[data-buffer-graph] svg')).toContainText('F / (E/D)');
  await player.locator('[data-reset]').click();await expect(out).toContainText('V: x = 0.000 m, F = 48.00 kN');
  await slider.fill('1.571');await expect(out).toContainText('S: x = 0.360 m, F = 48.00 kN');
  await slider.fill('2');await expect(out).toContainText('R: x = 0.360 m, F = 0.00 kN');
  await slider.fill('3.142');await expect(out).toContainText('S: x = 0.000 m, F = 0.00 kN');
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await player.screenshot({path:info.outputPath('three-buffers-'+width+'.png')});
 }
 await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-buffer-device] svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
