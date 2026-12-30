import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="rotating-spring"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await player.locator('[data-reset]').click();
        await expect(out).toContainText('r = 0.550 m');await slider.fill('0.5');await expect(out).toContainText('t = 1.000 s');
        await expect(player.locator('[data-rotating-block="1"]')).toBeVisible();await expect(player.locator('[data-rotating-graph] svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-rotating-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
