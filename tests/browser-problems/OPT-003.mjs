import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="layered-refraction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [i,value] of [[1,'x = 26.2 mm / t = 0.198 ns'],[3,'液体・空気境界：臨界'],[5,'x = 216.0 mm / t = 0.983 ns'],[6,'ガラス・液体境界：臨界'],[8,'x = 43.2 mm / t = 0.234 ns']]){
          await slider.fill(String(i));await expect(out).toContainText(value);
        }
        await slider.fill('5');await player.screenshot({path:info.outputPath('layered-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
