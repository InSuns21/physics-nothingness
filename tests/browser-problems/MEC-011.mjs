import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="spring-drop"]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-trial]').selectOption('series');await player.locator('[data-peak]').click();await expect(out).toContainText('圧縮 0.200 m');await expect(out).toContainText('ばね1 15.00 N');
        await player.locator('[data-trial]').selectOption('parallel');await player.locator('[data-peak]').click();await expect(out).toContainText('圧縮 0.050 m');await expect(out).toContainText('ばね1 5.00 N');await player.screenshot({path:info.outputPath('spring-drop-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await player.locator('[data-time]').inputValue())).toBeGreaterThan(0);await play.click();
      }
      await player.locator('[data-peak]').click();await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('spring-drop-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
