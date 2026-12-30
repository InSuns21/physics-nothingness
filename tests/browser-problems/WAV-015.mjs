import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="phase-sensor-wave"]'),slider=player.locator('[data-time]'),speed=player.locator('[data-phase-speed]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await player.locator('[data-reset]').click();
        await expect(out).toContainText('Pの遅れ 1.000π / Qの遅れ 0.000π');await speed.selectOption('60');await expect(out).toContainText('Pの遅れ 1.000π / Qの遅れ 0.667π');await slider.fill('75');await expect(out).toContainText('時刻 7.5 ms');
        await slider.press('ArrowRight');await expect(out).toContainText('時刻 7.6 ms');await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('phase-wave-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('phase-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('phase-print.png')});await page.emulateMedia({media:'screen'});
}
