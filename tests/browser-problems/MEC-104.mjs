import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="inclined-projectile"]'),angle=player.locator('[data-incline-angle]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.fill('45');await slider.fill('1');await expect(out).toContainText('斜面方向距離=4.88 m');await expect(out).toContainText('飛行時間=0.60 s');
        await angle.fill('75');await slider.fill('1');await expect(out).toContainText('斜面方向距離=4.88 m');await expect(out).toContainText('飛行時間=1.63 s');
        await angle.fill('60');await slider.fill('1');await expect(out).toContainText('斜面方向距離=6.67 m');await expect(out).toContainText('接触なし');
        await player.screenshot({path:info.outputPath('mec-104-'+width+'.png')});await player.locator('[data-reset]').click();await slider.press('ArrowRight');expect(Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-incline-device] svg')).toBeVisible();await expect(player.locator('[data-incline-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
