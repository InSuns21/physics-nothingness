import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="shm-116"]'),slider=player.locator('[data-time]'),N=player.locator('[data-normal]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('滑走');await expect(out).toContainText('周期 0.671 s');
  await slider.fill('0.40');await expect(out).toContainText('固着');await N.selectOption('2');await expect(out).toContainText('周期 0.807 s');await slider.fill('0.35');await expect(out).toContainText('固着');
  await expect(player.locator('[data-motion] svg')).toBeVisible();await expect(player.locator('[data-graph] svg')).toBeVisible();await player.screenshot({path:info.outputPath('shm116-'+width+'.png')});
  await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-motion] svg')).toBeVisible();await expect(player.locator('[data-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('shm116-print.png')});await page.emulateMedia({media:'screen'});
}
