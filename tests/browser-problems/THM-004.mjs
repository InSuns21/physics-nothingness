import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="vapor-transfer"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await expect(out).toContainText('液体 = 0.667 mmol');
        await slider.fill('50');await expect(out).toContainText('T = 400 K');await expect(out).toContainText('p = 3.320 kPa');await expect(out).toContainText('液体 = 0.000 mmol');
        await slider.fill('150');await expect(out).toContainText('p = 2.767 kPa');await expect(player.locator('[data-vapor-liquid]')).toHaveAttribute('height','0');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await player.locator('[data-reset]').click();
        await player.screenshot({path:info.outputPath('vapor-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('vapor-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
