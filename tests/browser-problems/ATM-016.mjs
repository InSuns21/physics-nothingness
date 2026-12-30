import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="photon-recoil"]'),mass=player.locator('[data-recoil-rest]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mass.selectOption('2000');await slider.fill('2');await expect(out).toContainText('K = 1.000 keV');
        await mass.selectOption('4000');await expect(out).toContainText('K = 0.500 keV');await slider.fill('4');await expect(out).toContainText('K = 2.000 keV');
        await expect(player.locator('[data-recoil-graphic] svg')).toBeVisible();
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('2');await expect(out).toContainText('K = 1.000 keV');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(2);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-recoil-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
