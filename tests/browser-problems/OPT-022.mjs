import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="gas-cell-fringes"]'),a=player.locator('[data-time]'),b=player.locator('[data-gas-b]'),t=player.locator('[data-gas-t]'),out=player.locator('[data-state]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('光路差 / 波長 = 0.00');
  await a.fill('100');await expect(out).toContainText('移動 = 7.200 mm');
  await t.selectOption('360');await b.fill('60');await expect(out).toContainText('光路差 / 波長 = 30.00');
  await b.fill('120');await expect(out).toContainText('移動 = 0.000 mm');
  await b.fill('119');await expect(out).toContainText('最大値 = 0.000');
  await player.screenshot({path:info.outputPath('gas-fringes-'+width+'.png')});
  await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await a.inputValue())).toBeGreaterThan(0);
  await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
