import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="point-charge-equilibrium"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-equilibrium]').click();await expect(out).toContainText('電位 = 270.00 V');await expect(out).toContainText('合力 = 0.00 μN');
        await slider.fill('0.5');await expect(out).toContainText('合力 = -2.40 μN');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.25');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('point-charge-equilibrium-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
