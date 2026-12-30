import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="connected-vessels"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),trial=player.locator('[data-connected-trial]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('I');await player.locator('[data-reset]').click();await expect(out).toContainText('初期状態');await expect(out).toContainText('150.0 kPa');
        await expect(slider).toBeVisible({timeout:5000});await slider.fill('1');await expect(out).toContainText('A: 360.0 K, 90.0 kPa');await expect(out).toContainText('正味熱量 = 0.0 J');
        await trial.selectOption('II');await expect(out).toContainText('A: 300.0 K, 107.1 kPa');await expect(out).toContainText('正味熱量 = 257.1 J');
        await expect(player.locator('[data-connected-graphic] svg')).toBeVisible();await player.screenshot({path:info.outputPath('thm014-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect(out).toContainText('最終状態',{timeout:5000});await expect(play).toHaveText('再生');
      await player.locator('[data-reset]').click();await play.click();await play.click();await expect(slider).toHaveValue('0');await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
