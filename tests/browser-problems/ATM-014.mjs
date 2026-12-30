import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="photo-charge"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});await player.scrollIntoViewIfNeeded();
        await slider.fill('4');await expect(out).toContainText('強：200 pC、1.00 V、飽和');await expect(out).toContainText('弱：160 pC、0.80 V、未飽和');
        await slider.fill('6');await expect(out).toContainText('弱：200 pC、1.00 V、飽和');
        await player.locator('[data-reset]').click();await expect(out).toContainText('照射 0 回');
        await play.click();await expect(play).toHaveText('停止');await expect(out).toContainText('照射 1 回');
        await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('photo-charge-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
