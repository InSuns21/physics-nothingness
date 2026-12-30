import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="accelerating-pendulum"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('下向き 0.160 rad / 静止 0.160 rad / 上向き 0.160 rad');
        await slider.fill('0.5');
        await expect(out).toContainText('自由落下 0.160 rad');
        await expect(player.locator('[data-accel-pend-bob="0"]')).toBeVisible();
        await expect(player.getByText('周期なし')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('[data-accel-pend-graphic] svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
