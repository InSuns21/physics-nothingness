import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="xray-spectrum"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),metal=player.locator('[data-xray-metal]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await metal.selectOption('A');await player.locator('[data-reset]').click();await expect(out).toContainText('V = 15.00 kV');
        await slider.fill('8');await expect(out).toContainText('短波長端 18.90');await expect(out).toContainText('特性線 6.90');
        const end=await player.locator('[data-xray-end]').getAttribute('d'),peak=await player.locator('[data-xray-peak]').getAttribute('d');
        await metal.selectOption('B');await expect(out).toContainText('特性線 10.10');await expect(player.locator('[data-xray-end]')).toHaveAttribute('d',end);expect(await player.locator('[data-xray-peak]').getAttribute('d')).not.toBe(peak);
        await player.screenshot({path:info.outputPath('xray-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
}
