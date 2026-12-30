import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="accelerating-float"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('T = 12.00 N');
        await slider.fill('7.5');await expect(out).toContainText('tan θ = 0.750');await expect(out).toContainText('T = 15.00 N');
        await slider.fill('-7.5');await expect(out).toContainText('tan θ = -0.750');await expect(out).toContainText('水圧合力 = 25.00 N');
        await player.screenshot({path:info.outputPath('accelerating-float-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
