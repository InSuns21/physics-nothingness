import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="incline-scale"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),angle=player.locator('[data-angle]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.fill('30');await player.locator('[data-reset]').click();await expect(out).toContainText('指示値 60.00 N');
        await slider.fill('0.5');await expect(out).toContainText('指示値 55.00 N');await expect(out).toContainText('速さ 1.41 m/s');
        await slider.fill('1');await expect(out).toContainText('指示値 55.00 N');await expect(out).toContainText('速さ 2.83 m/s');
        await angle.fill('60');await expect(out).toContainText('糸で静止');await slider.fill('0.5');await expect(out).toContainText('指示値 45.00 N');
        await player.screenshot({path:info.outputPath('mec-120-'+width+'.png')});
        await player.locator('[data-reset]').click();await slider.press('ArrowRight');await expect(out).toContainText('滑走中');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
