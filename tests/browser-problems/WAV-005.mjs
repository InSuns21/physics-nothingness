import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="dual-source-pressure"]'),out=player.locator('[data-state]'),x=player.locator('[data-dual-position]'),lag=player.locator('[data-dual-lag]'),phase=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-dual-ratio]').selectOption('2');await lag.fill('0.25');await x.fill('0.25');await expect(out).toContainText('M/a = 3.000');
        const first=Number(await player.locator('[data-dual-receiver]').getAttribute('x'));
        await x.fill('0.75');await expect(out).toContainText('M/a = 1.000');expect(Number(await player.locator('[data-dual-receiver]').getAttribute('x'))).toBeGreaterThan(first);
        await x.fill('0.5');await expect(out).toContainText('M/a = 2.236');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await phase.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await expect(out).toContainText('M/a = 2.236');
        await player.screenshot({path:info.outputPath('wav005-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-dual-graphic] svg')).toBeVisible();await expect(player.locator('[data-dual-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
