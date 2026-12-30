import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="flux-loop"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-trial]').selectOption('rect');await slider.fill('0.2');await expect(out).toContainText('I = -0.150 A');
        await slider.fill('0.8');await expect(out).toContainText('I = 0.000 A');
        await slider.fill('1.6');await expect(out).toContainText('熱 = 7.20 mJ');
        await player.locator('[data-trial]').selectOption('tri');await slider.fill('1.5');await expect(out).toContainText('I = 0.225 A');
        await slider.fill('1.6');await expect(out).toContainText('熱 = 9.60 mJ');
        await slider.fill('0.3');await player.screenshot({path:info.outputPath('flux-loop-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('flux-loop-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
