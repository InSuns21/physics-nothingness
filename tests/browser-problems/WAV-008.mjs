import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="water-wave-fronts"]'),mode=player.locator('[data-wave-mode]'),angle=player.locator('[data-wave-angle]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('forward');await angle.selectOption('30');await player.locator('[data-reset]').click();await expect(out).toContainText('屈折 19.5°');
        await mode.selectOption('reverse');await angle.selectOption('41.810314895778596');await expect(out).toContainText('臨界：90°');await angle.selectOption('60');await expect(out).toContainText('進行屈折波なし');
        await mode.selectOption('reflect');await expect(angle).toBeDisabled();await slider.fill('0.39');await expect(out).toContainText('反射前');await slider.fill('0.4');await expect(out).toContainText('反射波あり');await slider.fill('1');await expect(out).toContainText('反射 1.00 s');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
