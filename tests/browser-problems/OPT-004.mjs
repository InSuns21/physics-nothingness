import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="prism-deviation"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('30');await expect(out).toContainText('δ = 30.00°');await expect(player.locator('[data-prism-point]')).toBeVisible();
        await player.screenshot({path:info.outputPath('prism-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('20');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(20);await play.click();
        await slider.fill('40');await expect(out).toContainText('δ = 34.30°');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
