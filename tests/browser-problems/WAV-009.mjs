import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="doppler-pass"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('-3');await expect(out).toContainText('f = 1730.0 Hz');await expect(out).toContainText('外向き速度 = -6.00 m/s');
        await slider.fill('3');await expect(out).toContainText('f = 1670.0 Hz');await expect(out).toContainText('外向き速度 = 6.00 m/s');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await expect(out).toContainText('f = 1700.0 Hz');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('doppler-pass-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
