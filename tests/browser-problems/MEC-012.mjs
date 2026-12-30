import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="turntable-friction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('B：限界の 40.0%');
        await slider.fill('1');await expect(out).toContainText('B：限界の 100.0%');await expect(out).toContainText('滑り出す直前');
        await expect(player.locator('[data-turntable-body]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('turntable-'+width+'.png')});
        await page.locator('#setup figure').first().screenshot({path:info.outputPath('turntable-setup-'+width+'.png')});
        await page.locator('#answer-1 figure').first().screenshot({path:info.outputPath('turntable-uniform-fbd-'+width+'.png')});
        await page.locator('#answer-2 figure').first().screenshot({path:info.outputPath('turntable-fbd-'+width+'.png')});
        await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('turntable-print.png')});await page.emulateMedia({media:'screen'});
}
