import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="wind-pulse-transit"]'),slider=player.locator('[data-time]'),dir=player.locator('[data-wind-dir]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await dir.selectOption('xp');await slider.fill('1');await expect(out).toContainText('345.906 m/s');await expect(out).toContainText('到着');expect(Number(await player.locator('[data-wind-ray]').getAttribute('cx'))).toBeCloseTo(365,8);
        await dir.selectOption('xm');await slider.fill('1');await expect(out).toContainText('333.906 m/s');
        await dir.selectOption('yp');await slider.fill('1');await expect(out).toContainText('347.947 m/s');
        await dir.selectOption('ym');await slider.fill('1');await expect(out).toContainText('331.947 m/s');
        await slider.fill('0.5');await expect(out).toContainText('伝播中');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await player.screenshot({path:info.outputPath('wind-pulse-transit-'+width+'.png')});
      }
      await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
