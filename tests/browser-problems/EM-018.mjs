import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="cyclotron-count"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-cyclotron-mode]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('4');await expect(out).toContainText('r = 0.124 m');await expect(out).toContainText('半径条件を満たす');
        await mode.selectOption('miss');await expect(out).toContainText('r = 0.108 m');await expect(out).toContainText('半径条件未達');await expect(out).toContainText('t = 12.57 μs');
        await slider.fill('5');await expect(out).toContainText('半径条件を満たす');await expect(out).toContainText('加速回数 = 4');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await expect(mode).toHaveValue('normal');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('cyclotron-count-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
