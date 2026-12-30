import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      await expect(page.locator('[data-slab-free-body] svg')).toBeVisible();
      const player=page.locator('[data-animation-kind="charged-slab"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),mode=player.locator('[data-slab-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await mode.selectOption('slow');await slider.fill('0.25');await expect(out).toContainText('位置 0.050 m');await mode.selectOption('fast');await expect(out).toContainText('位置 0.150 m');await expect(out).toContainText('周期 3.571 s');await slider.fill('0.75');await expect(out).toContainText('位置 -0.150 m');await player.screenshot({path:info.outputPath('charged-slab-'+width+'.png')});await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
}
