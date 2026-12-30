import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="slit-masks"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-probe="150"]').click();await expect(out).toContainText('全開 0.00、E 2.00、M 2.00');
        await player.locator('[data-probe="200"]').click();await expect(out).toContainText('全開 2.00、E 0.00、M 6.00');
        await expect(player.locator('[data-mask-point]')).toHaveCount(3);await player.screenshot({path:info.outputPath('slit-masks-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
