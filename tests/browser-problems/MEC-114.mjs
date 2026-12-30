import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="gravity-tunnel"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-tunnel-mid]').click();
        await expect(out).toContainText('6400 m/s');
        await expect(out).toContainText('4800 m/s');
        await expect(player.locator('[data-tunnel-ball="2"]')).toBeVisible();
        await player.locator('[data-tunnel-end]').click();
        await expect(out).toContainText('t = 2513 s');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('t = 0 s');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
