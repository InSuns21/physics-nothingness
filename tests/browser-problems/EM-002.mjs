import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="em-002-charge"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('I = 0.1600 A');
        await player.locator('[data-switch]').click();await expect(out).toContainText('放電中');await expect(out).toContainText('U = 0.0800 J / H₁ = 0.2400 J');
        await slider.fill((3*Math.log(2)).toFixed(5));await expect(out).toContainText('H₂ = 0.0600 J');
        await player.screenshot({path:info.outputPath('em002-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
