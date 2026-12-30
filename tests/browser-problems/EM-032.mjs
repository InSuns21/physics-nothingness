import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="eddy-tube"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('通過距離 0.00 m');
        await slider.fill('0.5');await expect(out).toContainText('A: 2.5 s, 0.036 W, 0.090 J');await expect(out).toContainText('B: 1.0 s, 0.090 W, 0.090 J');
        await slider.fill('1');await expect(out).toContainText('A: 5.0 s, 0.036 W, 0.180 J');await expect(out).toContainText('B: 2.0 s, 0.090 W, 0.180 J');await expect(out).toContainText('指示値の増分（両筒） 0.30 N');
        await expect(player.locator('[data-eddy-magnet="A"]')).toBeVisible();await expect(player.locator('[data-eddy-magnet="B"]')).toBeVisible();await player.screenshot({path:info.outputPath('em-032-'+width+'.png')});
        await player.locator('[data-reset]').click();await slider.press('ArrowRight');await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
