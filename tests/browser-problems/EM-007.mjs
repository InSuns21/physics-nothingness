import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="rectifier-wave"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-trial]').selectOption('direct');await player.locator('[data-resistance]').selectOption('24');await slider.fill('0.75');await expect(out).toContainText('i = -0.500 A');await slider.fill('1');await expect(out).toContainText('熱 = 60.0 mJ');
        await player.locator('[data-trial]').selectOption('half');await slider.fill('0.75');await expect(out).toContainText('i = 0.000 A');await player.locator('[data-resistance]').selectOption('12');await slider.fill('1');await expect(out).toContainText('熱 = 60.0 mJ');
        await player.locator('[data-trial]').selectOption('full');await player.locator('[data-resistance]').selectOption('24');await slider.fill('0.75');await expect(out).toContainText('i = 0.500 A');await slider.fill('1');await expect(out).toContainText('電荷 = 6.37 mC');await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');await player.screenshot({path:info.outputPath('rectifier-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('rectifier-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
