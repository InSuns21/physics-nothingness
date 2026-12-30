import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="balance-calibration"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-mode]').selectOption('velocity');
        await player.locator('[data-speed]').selectOption('0.2');await expect(out).toContainText('0.130 V');await slider.fill('0.5');await expect(out).toContainText('t = 1.00 s');
      await player.locator('[data-speed]').selectOption('-0.2');await expect(out).toContainText('-0.110 V');
      await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      await player.locator('[data-mode]').selectOption('force');await player.locator('[data-ratio]').selectOption('1');await player.locator('[data-loaded]').uncheck();await expect(out).toContainText('I = 0.500 A');await player.locator('[data-loaded]').check();await expect(out).toContainText('I = 2.000 A');
      await player.locator('[data-ratio]').selectOption('1.2');await expect(out).toContainText('未補正質量 = 0.075 kg');await expect(out).toContainText('補正質量 = 0.090 kg');
      await player.screenshot({path:info.outputPath('balance-'+width+'.png')});
      await player.locator('[data-mode]').selectOption('velocity');await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
