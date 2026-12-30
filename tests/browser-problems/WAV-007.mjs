import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="closed-pipe-modes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-pipe-temp]').selectOption('17.5');await player.locator('[data-pipe-mode]').selectOption('2');await player.locator('[data-reset]').click();
        await expect(out).toContainText('300.0 Hz');await expect(out).toContainText('λ = 1.140 m');
        await slider.fill('0.25');await expect(out).toContainText('最大振幅 = 0.000');
        await player.locator('[data-pipe-temp]').selectOption('46');await expect(out).toContainText('315.0 Hz');await expect(out).toContainText('λ = 1.140 m');
        await player.locator('[data-pipe-mode]').selectOption('1');await expect(out).toContainText('105.0 Hz');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
