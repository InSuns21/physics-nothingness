import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="oil-drop"]'),mode=player.locator('[data-oil-mode]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('up');await slider.fill('1');await expect(out).toContainText('速度 = 0.10 mm/s');
        const up=Number(await player.locator('[data-oil-drop]').getAttribute('cy'));expect(up).toBeLessThan(90);
        await mode.selectOption('down');await slider.fill('1');await expect(out).toContainText('速度 = -0.30 mm/s');
        expect(Number(await player.locator('[data-oil-drop]').getAttribute('cy'))).toBeGreaterThan(90);
        await mode.selectOption('zero');await slider.fill('1');await expect(out).toContainText('速度 = 0.00 mm/s');
        expect(Number(await player.locator('[data-oil-drop]').getAttribute('cy'))).toBe(90);
      }
      await mode.selectOption('up');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
