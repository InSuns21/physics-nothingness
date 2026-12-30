import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="rod-wall-limit"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-rod-limit]').click();
        await expect(out).toContainText('s/L = 0.65');
        await expect(out).toContainText('静止可能');
        await player.locator('[data-rod-end]').click();
        await expect(out).toContainText('静止不可');
        await expect(player.locator('[data-rod-weight]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('必要摩擦力 = 15.00 N');
      }
}
