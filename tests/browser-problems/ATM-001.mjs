import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="photoelectron-filter"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0');await expect(out).toContainText('合計 = 10.00 μA');await slider.fill('1');await expect(out).toContainText('合計 = 7.00 μA');await slider.fill('2.5');await expect(out).toContainText('B = 0.00 μA / 合計 = 1.00 μA');await slider.fill('3');await expect(out).toContainText('合計 = 0.00 μA');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');await slider.fill('2.5');await player.screenshot({path:info.outputPath('photoelectron-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('photoelectron-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
