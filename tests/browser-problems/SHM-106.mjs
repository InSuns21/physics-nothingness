import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="slack-cords"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-slack-amplitude]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('0.2');await player.locator('[data-reset]').click();await expect(out).toContainText('x = 0.30 m');await expect(out).toContainText('周期 T = 1.66 s');
        await slider.fill('0.5');await expect(out).toContainText('x = -0.30 m');await expect(out).toContainText('v = 0.00 m/s');
        await mode.selectOption('0.1');await expect(out).toContainText('周期 T = 2.06 s');await expect(out).toContainText('x = 0.20 m');
        await slider.fill('1');await expect(out).toContainText('t = 2.06 s');
        await expect(player.locator('[data-slack-ball]')).toBeVisible();await expect(player.locator('[data-slack-marker]')).toBeVisible();
        await player.screenshot({path:info.outputPath('slack-cords-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('0.5');await page.emulateMedia({media:'print'});await expect(player.locator('[data-slack-device] svg')).toBeVisible();await expect(player.locator('[data-slack-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('slack-cords-print.png')});await page.emulateMedia({media:'screen'});
}
