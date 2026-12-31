import {expect} from '@playwright/test';
export default async function check({page,ready}){
  const player=page.locator('[data-animation-kind="electron-crystal-refraction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
    await player.locator('[data-reset]').click();
    await expect(out).toContainText('経路差/波長 = 1.000、相対強度 = 1.000');
    await slider.fill('84');await expect(out).toContainText('経路差/波長 = 2.000、相対強度 = 1.000');
    await slider.fill('42');await expect(out).toContainText('経路差/波長 = 1.500、相対強度 = 0.000');
    await slider.fill('204');await expect(out).toContainText('経路差/波長 = 3.000、相対強度 = 1.000');
    await player.locator('[data-reset]').click();await expect(slider).toHaveValue('12');
    await expect(player.locator('svg')).toBeVisible();
  }
  await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
