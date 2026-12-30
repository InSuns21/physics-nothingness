import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="cycloid-sync"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-cycloid-mode]'),amplitude=player.locator('[data-cycloid-amplitude]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('sync');await amplitude.selectOption('0.4');await expect(out).toContainText('小球1 保持中');await slider.fill('1');await expect(out).toContainText('到着予定 0.628 s / 0.628 s');await expect(out).toContainText('小球1 到着');await expect(out).toContainText('小球2 到着');
  await amplitude.selectOption('0.8');await expect(out).toContainText('s = 0.80 m');await mode.selectOption('same');await slider.fill('0.5');await expect(out).toContainText('到着予定 0.314 s / 0.628 s');await expect(out).toContainText('小球1 到着');await expect(out).toContainText('小球2 滑走中');await expect(player.locator('[data-cycloid-two]')).toBeVisible();await player.screenshot({path:info.outputPath('cycloid-sync-'+width+'.png')});
  await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-cycloid-device] svg')).toBeVisible();await expect(player.locator('[data-cycloid-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('cycloid-sync-print.png')});await page.emulateMedia({media:'screen'});
}
