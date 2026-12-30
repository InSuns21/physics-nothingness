import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="kundt-tube"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),gas=player.locator('[data-kundt-gas]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await gas.selectOption('0');await player.locator('[data-reset]').click();await expect(out).toContainText('音速 340 m/s');
        const particle=player.locator('[data-kundt-particle="4"]'),initial=Number(await particle.getAttribute('cx'));
        await slider.fill('0.5');expect(Number(await particle.getAttribute('cx'))).toBeLessThan(initial);await expect(out).toContainText('0.500 ms');
        await gas.selectOption('1');await expect(out).toContainText('音速 260 m/s');await expect(out).toContainText('内部の山 7 個');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('wav004-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-kundt-graphic] svg')).toBeVisible();await expect(player.locator('[data-kundt-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
