import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="helical-particle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-helix-field]').selectOption('1');await player.locator('[data-helix-sign]').selectOption('1');await player.locator('[data-reset]').click();
        await slider.fill('0.5');await expect(out).toContainText('d = 10.00 cm');
        await player.locator('[data-helix-field]').selectOption('2');await expect(out).toContainText('d = 0.00 cm');
        await slider.fill('0.25');await expect(out).toContainText('d = 5.00 cm');
        const spot=player.locator('[data-helix-spot]'),y=await spot.getAttribute('cy');
        await player.locator('[data-helix-sign]').selectOption('-1');await expect(out).toContainText('d = 5.00 cm');await expect(spot).not.toHaveAttribute('cy',y);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
