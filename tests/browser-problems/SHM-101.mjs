import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="incline-spring"]'),slider=player.locator('[data-time]'),origin=player.locator('[data-incline-origin]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await origin.selectOption('natural');
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('x1 = 0.100 m / x2 = 0.100 m');
        await slider.fill('0.5');
        await expect(out).toContainText('x1 = 0.000 m / x2 = 0.200 m');
        await origin.selectOption('equilibrium');
        await expect(out).toContainText('y1 = -0.050 m / y2 = 0.050 m');
        await slider.fill('0.25');
        await expect(out).toContainText('y1 = 0.000 m / y2 = 0.000 m');
        await expect(player.locator('[data-incline-block="1"]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('[data-incline-graph] svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
