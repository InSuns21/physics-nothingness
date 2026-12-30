import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="lc-partition"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await player.locator('[data-lc-connect]').click();await expect(out).toContainText('第1回・接続');await expect(out).toContainText('I = 48.00 mA');
        await player.locator('[data-lc-detach]').click();await expect(out).toContainText('第1回・切離し');await expect(out).toContainText('v = -6.00 V');
        await player.locator('[data-lc-connect]').click();await expect(out).toContainText('第2回・接続');await expect(out).toContainText('I = -24.00 mA');
        await player.locator('[data-lc-detach]').click();await expect(out).toContainText('v = 3.00 V');
        await player.locator('[data-lc-detach]').click();await expect(out).toContainText('v = -1.50 V');await expect(out).toContainText('合計 = 288.00 μJ');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
}
