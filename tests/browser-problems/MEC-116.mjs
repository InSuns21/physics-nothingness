import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="bounce-timing"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-bounce-first]').click();
        await expect(out).toContainText('t = 0.50 s');
        await expect(out).toContainText('A：第1反発');
        await expect(out).toContainText('最高点 0.450 m');
        await expect(out).toContainText('最高点 0.800 m');
        await player.locator('[data-bounce-limit]').click();
        await expect(out).toContainText('A：静止');
        await expect(out).toContainText('検出 4 回');
        await expect(player.locator('[data-bounce-ball="A"]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('t = 0.00 s');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
