import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="compton-scattering"]'),angle=player.locator('[data-angle]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.fill('90');await slider.fill('1');await expect(out).toContainText('散乱波長 7.20 pm');
        await expect(out).toContainText('電子 K = 0.086 MeV');
        expect(Number(await player.locator('[data-compton-photon]').getAttribute('cy'))).toBeLessThan(111);
        expect(Number(await player.locator('[data-compton-electron]').getAttribute('cy'))).toBeGreaterThan(111);
        await angle.fill('180');await expect(out).toContainText('散乱波長 9.60 pm');
        expect(Number(await player.locator('[data-compton-photon]').getAttribute('cx'))).toBeLessThan(180);
        await angle.fill('0');await expect(out).toContainText('電子 K = 0.000 MeV');
        expect(Number(await player.locator('[data-compton-electron]').getAttribute('cx'))).toBe(180);
      }
      await angle.fill('90');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
