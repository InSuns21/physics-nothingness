import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="string-modes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-string-boundary]').selectOption('free');
        await player.locator('[data-string-mode]').selectOption('2');
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('15.0 Hz');await expect(player.locator('[data-mode-ring]')).toBeVisible();
        await slider.fill('0.25');await expect(out).toContainText('y/a = 0.000');
        await player.locator('[data-string-boundary]').selectOption('fixed');await expect(out).toContainText('20.0 Hz');await expect(player.locator('[data-mode-ring]')).toHaveCount(0);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
