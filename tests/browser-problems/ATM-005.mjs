import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="electron-em-ratio"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-ratio-trial]').selectOption('0');await player.locator('[data-reset]').click();await expect(out).toContainText('35.20 V');
        await slider.fill('0.5');await expect(out).toContainText('2.000 cm');
        await player.locator('[data-ratio-trial]').selectOption('1');await expect(out).toContainText('79.20 V');await expect(out).toContainText('3.000 cm');await expect(slider).toHaveValue('0');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
