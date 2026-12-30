import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="oscillating-receiver"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('N = 0.000');
        await slider.fill('0.5');await expect(out).toContainText('f = 996.858 Hz');
        await slider.fill('1');await expect(out).toContainText('N = 998.000');
        await slider.fill('1.5');await expect(out).toContainText('f = 1003.142 Hz');
        await slider.fill('2');await expect(out).toContainText('N = 2000.000');
        await expect(player.locator('[data-receiver-graphic] svg')).toBeVisible();
        await expect(player.locator('[data-receiver-graph] svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('mix002-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-receiver-graphic] svg')).toBeVisible();await expect(player.locator('[data-receiver-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
