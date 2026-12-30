import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="capacitor-overlap"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-overlap-mode]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('A');await player.locator('[data-reset]').click();await expect(out).toContainText('C = 100.0 pF');
        const start=Number(await player.locator('[data-overlap-area]').getAttribute('width'));await slider.fill('4');await expect(out).toContainText('Q = 4.00 nC');await expect(out).toContainText('電気的な力の仕事 = 20.00 nJ');expect(Number(await player.locator('[data-overlap-area]').getAttribute('width'))).toBe(start*2);
        await mode.selectOption('B');await expect(out).toContainText('V = 10.00 V');await expect(out).toContainText('電気的な力の仕事 = 10.00 nJ');
        await player.screenshot({path:info.outputPath('overlap-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
}
