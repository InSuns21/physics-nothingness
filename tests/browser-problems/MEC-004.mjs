import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="pendulum-release"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-release]').click();await expect(out).toContainText('解除後');await expect(out).toContainText('13.33 N');
        const releaseTime=Number(await slider.inputValue());await slider.fill(String(releaseTime-.001));await expect(out).toContainText('固定中');await expect(out).toContainText('30.00 N');
        await player.locator('[data-release]').click();await player.screenshot({path:info.outputPath('pendulum-release-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('固定中');await expect(out).toContainText('0.00 N');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await player.locator('[data-release]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('pendulum-release-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
