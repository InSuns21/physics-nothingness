import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="wedge-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('2');await expect(out).toContainText('3.00 mm / 暗線 14 本');
        await player.locator('[data-medium]').selectOption('1.2');await expect(out).toContainText('2.50 mm / 暗線 17 本');
        await expect(player.locator('[data-dark-order="24"]')).toHaveCount(1);
        await player.screenshot({path:info.outputPath('wedge-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
