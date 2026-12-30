import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="vt-triangle-cycle"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-vt-end]').click();
        await expect(out).toContainText('累積仕事 = 60.00 J');
        await expect(out).toContainText('累積放熱 = 660.00 J');
        await expect(player.locator('[data-vt-point]')).toBeVisible();
        await expect(player.locator('[data-pv-point]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(slider).toHaveValue('0');
        await expect(out).toContainText('累積仕事 = 0.00 J');
      }
}
