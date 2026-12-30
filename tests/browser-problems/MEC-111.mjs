import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="staircase-projectile"]'),out=player.locator('[data-state]'),speed=player.locator('[data-stair-speed]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await speed.selectOption('3');
        await player.locator('[data-stair-hit]').click();
        await expect(out).toContainText('第2段に接触');
        await expect(out).toContainText('x = 0.849 m');
        await speed.selectOption('5');
        await player.locator('[data-stair-hit]').click();
        await expect(out).toContainText('第4段の右端に接触');
        await expect(out).toContainText('x = 2.000 m');
        await expect(player.locator('[data-stair-contact]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('t = 0.000 s');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
