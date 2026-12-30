import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="dielectric-configurations"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-dielectric-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('isolated');await player.locator('[data-reset]').click();await expect(out).toContainText('体積割合 0.000');
        await slider.fill('0.25');await expect(out).toContainText('V = 10.00 V');await expect(out).toContainText('V = 8.00 V');
        expect(Number(await player.locator('[data-dielectric-a]').getAttribute('height'))).toBe(16.5);
        expect(Number(await player.locator('[data-dielectric-b]').getAttribute('width'))).toBe(35.5);
        await mode.selectOption('connected');await expect(out).toContainText('Q = 1.44 nC');await expect(out).toContainText('Q = 1.80 nC');
        await player.screenshot({path:info.outputPath('dielectric-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
}
