import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="motor-generator-load"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();
  await expect(out).toContainText('ω = 40.00 rad/s');await expect(out).toContainText('負荷電力 24.00 W');
  await player.locator('[data-motor-short]').click();
  await expect(out).toContainText('ω = 20.00 rad/s');await expect(out).toContainText('負荷電力 0.00 W');
  await slider.fill('4');await expect(out).toContainText('負荷電力 15.36 W');
  await player.locator('[data-reset]').click();await expect(player.locator('[data-motor-point]')).toHaveAttribute('cx','106');
  await player.locator('[data-motor-short]').click();await play.click();
  await expect(play).toHaveText('停止');
  await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);
  await play.click();await expect(play).toHaveText('再生');
  await player.locator('[data-reset]').click();await player.screenshot({path:info.outputPath('motor-generator-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});
 await expect(player.locator('[data-motor-device] svg')).toBeVisible();
 await expect(player.locator('[data-motor-graph] svg')).toBeVisible();
 await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
