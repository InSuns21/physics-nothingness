import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="two-ball-rebound"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-two-floor]').click();
        await expect(out).toContainText('床反発直後');
        await expect(out).toContainText('A：3.00 m/s');
        await player.locator('[data-two-impact]').click();
        await expect(out).toContainText('球間反発直後');
        await expect(out).toContainText('B：3.00 m/s');
        await player.locator('[data-two-apex]').click();
        await expect(out).toContainText('0.450 m');
        await expect(player.locator('[data-two-ball="B"]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('落下');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
