import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="rainbow-ray"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('86');await expect(out).toContainText('赤 θ = 42.03°');await expect(player.locator('[data-rainbow-ray]')).toBeVisible();
        await player.screenshot({path:info.outputPath('rainbow-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('70');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(70);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
