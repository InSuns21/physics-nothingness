import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="newton-rings"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('共通環 なし');
        await slider.fill('0.6');await expect(out).toContainText('A 3 本（中心暗） / B 4 本');
        await expect(out).toContainText('共通環 1.90 mm');
        await expect(player.locator('[data-ring-wave="0"]')).toHaveCount(3);
        await expect(player.locator('[data-ring-wave="1"]')).toHaveCount(4);
        await expect(player.locator('[data-dark-center="0"]')).toHaveCount(1);
        await expect(player.locator('[data-shared-wave="1"]')).toHaveCount(1);
        await player.screenshot({path:info.outputPath('newton-rings-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(.15);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
