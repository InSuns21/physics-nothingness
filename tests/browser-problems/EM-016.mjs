import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="dc-load-line"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('3');await expect(out).toContainText('I = 0.600 A');await expect(out).toContainText('V = 6.00 V');
        await slider.fill('13');await expect(out).toContainText('I = 0.400 A');await expect(out).toContainText('V = 3.00 V');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('8');await expect(out).toContainText('I = 0.480 A');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('dc-load-line-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
