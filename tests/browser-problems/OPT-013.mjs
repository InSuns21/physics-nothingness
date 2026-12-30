import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="apparent-depth"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [i,v] of [[0,'D = 18.00 cm'],[80,'D = 13.50 cm'],[100,'臨界方向'],[108,'全反射']]){
          await slider.fill(String(i));await expect(out).toContainText(v);
        }
        await slider.fill('80');await player.screenshot({path:info.outputPath('apparent-depth-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
