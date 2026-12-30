import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="mean-free-path"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});
        await player.scrollIntoViewIfNeeded();
        await slider.fill('3');await expect(out).toContainText('A：3回');await expect(out).toContainText('B：6回');await expect(out).toContainText('C：6回');
        await slider.fill('4');await expect(out).toContainText('C：8回');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await play.click();await expect(play).toHaveText('停止');await expect(out).not.toContainText('経過 0.0');
        await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('mean-free-path-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
