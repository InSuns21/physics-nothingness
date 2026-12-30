import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="parallel-wire-field"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),direction=player.locator('[data-wire-sign]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('合成磁場 = 20.00 μT');
        await slider.fill('0.75');await expect(out).toContainText('合成磁場 = 0.00 μT');
        await direction.selectOption('-1');await slider.fill('1.5');await expect(out).toContainText('合成磁場 = 0.00 μT');
        await slider.fill('0.5');await expect(out).toContainText('合成磁場 = 40.00 μT');await expect(out).toContainText('磁気力 x 成分 = -4.00 μN');
        await slider.fill('1');await expect(out).toContainText('導線上（適用外）');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.5');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('parallel-wire-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
