import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="two-gas-piston"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('Tₗ = 300.0 K');
        await player.locator('[data-contact]').click();await expect(out).toContainText('Tₗ = 800.0 K');await expect(out).toContainText('N = 0.0 N');
        await slider.fill('1');await expect(out).toContainText('N = 500.0 N');await expect(out).toContainText('Q = 2093.3 J');
        await player.screenshot({path:info.outputPath('two-gas-piston-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
