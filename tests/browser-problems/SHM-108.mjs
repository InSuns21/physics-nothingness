import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="massive-spring"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-massive-mass]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('0.2');await expect(out).toContainText('過小評価 = 18.4%');
        await mode.selectOption('0.6');await expect(out).toContainText('T = 0.84 s');await slider.fill('1');await expect(out).toContainText('t = 0.84 s');
        await expect(player.locator('[data-massive-marker]')).toBeVisible();await player.screenshot({path:info.outputPath('massive-spring-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-massive-device] svg')).toBeVisible();await expect(player.locator('[data-massive-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('massive-spring-print.png')});await page.emulateMedia({media:'screen'});
}
