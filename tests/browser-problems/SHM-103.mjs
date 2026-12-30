import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="mass-loading"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),ratio=player.locator('[data-loading-ratio]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await ratio.selectOption('0.6');await player.locator('[data-loading-event]').click();await expect(out).toContainText('v = -0.80 m/s');await expect(out).toContainText('D = 0.32 J');
        await ratio.selectOption('0');await player.locator('[data-loading-event]').click();await expect(out).toContainText('D = 0.50 J');
        await ratio.selectOption('1');await player.locator('[data-loading-event]').click();await expect(out).toContainText('D = 0.00 J');await expect(out).toContainText('B = 0.20 m');
        await player.screenshot({path:info.outputPath('shm-103-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-loading-device] svg')).toBeVisible();await expect(player.locator('[data-loading-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
