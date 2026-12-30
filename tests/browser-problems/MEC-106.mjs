import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="free-wedge"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-wedge-mode]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('free');await player.locator('[data-reset]').click();await expect(out).toContainText('t = 0.00 s');
        await slider.fill('1');await expect(out).toContainText('u = 5.00 m/s');await expect(out).toContainText('V = -1.00 m/s');await expect(out).toContainText('地面基準の速さ = 4.24 m/s');
        await mode.selectOption('fixed');await expect(out).toContainText('u = 4.58 m/s');await expect(out).toContainText('V = 0.00 m/s');
        await mode.selectOption('free');await expect(player.locator('[data-free-wedge-ball]')).toBeVisible();
        await player.screenshot({path:info.outputPath('free-wedge-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('free-wedge-print.png')});await page.emulateMedia({media:'screen'});
}
