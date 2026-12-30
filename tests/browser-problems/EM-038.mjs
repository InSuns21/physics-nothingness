import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="capacitor-reverse"]'),slider=player.locator('[data-time]'),ratio=player.locator('[data-reverse-ratio]'),stage=player.locator('[data-reverse-stage]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
 await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
 await ratio.selectOption('2');await stage.selectOption('1');await expect(out).toContainText('定常速度 2.000 m/s');await slider.fill('1');await expect(out).toContainText('発熱 0.060 J');
 await stage.selectOption('2');await expect(out).toContainText('q = -0.040 C');await expect(out).toContainText('定常速度 -0.667 m/s');await slider.fill('1');await expect(out).toContainText('発熱 0.107 J');await expect(player.locator('[data-reverse-rod]')).toBeVisible();
 await ratio.selectOption('1');await expect(out).toContainText('定常速度 0.000 m/s');await ratio.selectOption('0.5');await expect(out).not.toContainText('定常速度 -');
 await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await player.screenshot({path:info.outputPath('capacitor-reverse-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('[data-reverse-device] svg')).toBeVisible();await expect(player.locator('[data-reverse-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
