import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="binary-star-orbit"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('質量比 A:B = 2.00:1');
        const A=player.locator('[data-binary-star="A"]'),B=player.locator('[data-binary-star="B"]');
        expect(Number(await A.getAttribute('cx'))).toBeLessThan(210);expect(Number(await B.getAttribute('cx'))).toBeGreaterThan(210);
        await slider.fill('0.25');expect(Math.abs(Number(await A.getAttribute('cx'))-210)).toBeLessThan(.001);expect(Math.abs(Number(await B.getAttribute('cx'))-210)).toBeLessThan(.001);expect(Number(await A.getAttribute('cy'))).toBeGreaterThan(145);expect(Number(await B.getAttribute('cy'))).toBeLessThan(145);
        await expect(out).toContainText('時刻 1.57e5 s');await player.screenshot({path:info.outputPath('mec-107-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
