import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="load-power"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-power-low]').click();
        await expect(out).toContainText('負荷電力 = 9.00 W');
        await expect(out).toContainText('内部消費電力 = 27.00 W');
        await expect(out).toContainText('効率 = 25.0%');
        await player.locator('[data-power-high]').click();
        await expect(out).toContainText('負荷電力 = 9.00 W');
        await expect(out).toContainText('内部消費電力 = 3.00 W');
        await expect(out).toContainText('効率 = 75.0%');
        await expect(player.locator('[data-power-point]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('負荷電力 = 12.00 W');
      }
}
