import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="radiation-pressure"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('法線力 24.00 nN / 接線力 18.00 nN');
        await slider.fill('0.5');await expect(out).toContainText('法線力 36.00 nN / 接線力 9.00 nN');
        await player.locator('[data-angle]').selectOption('normal');await expect(out).toContainText('法線力 45.00 nN / 接線力 0.00 nN');
        await player.locator('[data-angle]').selectOption('oblique');await slider.fill('1');await expect(out).toContainText('法線力 48.00 nN / 接線力 0.00 nN');
        await player.screenshot({path:info.outputPath('pressure-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
}
