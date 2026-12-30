import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="plate-release"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await player.locator('[data-reset]').click();await expect(out).toContainText('N = 3.000 N');await slider.fill('1');await expect(out).toContainText('離脱後');await expect(out).toContainText('0.250 m');await expect(player.locator('[data-plate-ball]')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-plate-motion] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
