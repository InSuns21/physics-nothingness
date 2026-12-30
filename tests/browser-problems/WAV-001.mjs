import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="doppler-pipe"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('17');await expect(out).toContainText('37.0 cm');await expect(out).toContainText('41.0 cm');
        await player.locator('[data-reset]').click();await expect(out).toContainText('u = 0.0 m/s');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
        await player.screenshot({path:info.outputPath('doppler-pipe-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
