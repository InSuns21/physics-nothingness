import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="circular-flux"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const mode of ['linear','circle']){
          await player.locator('[data-trial]').selectOption(mode);
          for(const [i,v] of [[0,'I = 0.000 A'],[25,'I = -0.100 A'],[50,'I = 0.000 A'],[75,'I = 0.100 A']]){
            await slider.fill(String(i));await expect(out).toContainText(v);
          }
        }
        await slider.fill('25');await player.screenshot({path:info.outputPath('circular-flux-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
