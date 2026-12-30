import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="hall-plate"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),reverse=player.locator('[data-hall-reverse]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('U = 0.000 V');
        await slider.fill('0.5');await expect(out).toContainText('U = -0.050 V');await expect(out).toContainText('右端 負');
        await reverse.click();await expect(out).toContainText('U = 0.050 V');await expect(out).toContainText('右端 正');
        await slider.fill('-0.5');await expect(out).toContainText('U = -0.050 V');
        await expect(player.locator('[data-hall-graph-point]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('hall-plate-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
