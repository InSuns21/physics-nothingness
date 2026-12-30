import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="rlc-half-power"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-resistance]').selectOption('30');await player.locator('[data-frequency]').selectOption('100');await expect(out).toContainText('平均電力 = 0.60 W');await expect(out).toContainText('-45.0°');
        await player.locator('[data-frequency]').selectOption('400');await expect(out).toContainText('平均電力 = 0.60 W');await expect(out).toContainText('45.0°');
        await player.locator('[data-frequency]').selectOption('200');await expect(out).toContainText('平均電力 = 1.20 W');await player.locator('[data-resistance]').selectOption('15');await expect(out).toContainText('平均電力 = 2.40 W');
        await slider.fill('0.25');await expect(out).toContainText('t = 7.9 ms');await player.screenshot({path:info.outputPath('rlc-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
