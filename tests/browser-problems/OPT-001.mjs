import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="polarizer-angle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [a,value] of [[60,'C後 = 10.0'],[90,'C後 = 0.0'],[120,'C後 = 10.0'],[150,'C後 = 90.0'],[45,'C後 = 40.0']]){
          await slider.fill(String(a));await expect(out).toContainText(value);
        }
        await player.screenshot({path:info.outputPath('polarizer-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
