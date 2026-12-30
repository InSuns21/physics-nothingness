import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="mirror-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),color=player.locator('[data-mirror-color]'),plate=player.locator('[data-mirror-plate]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await color.selectOption('A');await plate.setChecked(false);await player.locator('[data-reset]').click();await expect(out).toContainText('明るさ / 最大値 = 1.000');
        await slider.fill('0.15');await expect(out).toContainText('明るさ / 最大値 = 0.000');await slider.fill('0.3');await expect(out).toContainText('明るさ / 最大値 = 1.000');
        await player.locator('[data-reset]').click();await plate.setChecked(true);await expect(out).toContainText('位相の周期数 = 25.00');await color.selectOption('B');await expect(out).toContainText('位相の周期数 = 30.00');
        await player.screenshot({path:info.outputPath('mirror-'+width+'.png')});await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
}
