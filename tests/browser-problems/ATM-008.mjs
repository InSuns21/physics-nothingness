import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="bragg-reflection"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('A：Δ/λ = 1.000');
        await slider.fill('0.6');await expect(out).toContainText('A：Δ/λ = 3.000、相対強度 1.000（強め合い）');
        await expect(out).toContainText('B：Δ/λ = 2.000、相対強度 1.000（強め合い）');
        await slider.fill('0.1');await expect(out).toContainText('A：Δ/λ = 0.500、相対強度 0.000');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.2');
        const gap=await player.evaluate(el=>el.querySelector('.controls').getBoundingClientRect().top-el.querySelector('svg').getBoundingClientRect().bottom);
        expect(gap).toBeLessThan(80);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
