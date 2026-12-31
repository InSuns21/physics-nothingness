import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="capacitor-reciprocation"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await slider.fill('0');await expect(out).toContainText('電流 -1.728 nA');
  await slider.fill('0.5');await expect(out).toContainText('電流 1.200 nA');await expect(out).toContainText('間隔 3.50 mm');
  await slider.fill('0.75');await expect(out).toContainText('間隔 3.25 mm');
  await player.screenshot({path:info.outputPath('em-153-'+width+'.png')});
  await player.locator('[data-reset]').click();await expect(out).toContainText('間隔 3.00 mm');
  await slider.press('ArrowRight');await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
  await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
