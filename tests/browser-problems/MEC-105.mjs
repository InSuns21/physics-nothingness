import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="radial-pull"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('F = 2.00 N');
        await slider.fill('3');
        await expect(out).toContainText('引いている途中');
        await player.locator('[data-radial-end]').click();
        await expect(out).toContainText('r = 0.400 m');
        await expect(out).toContainText('F = 6.75 N');
        await expect(out).toContainText('W = 0.750 J');
        await expect(player.locator('[data-radial-ball]')).toBeVisible();
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('[data-radial-graphic] svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
