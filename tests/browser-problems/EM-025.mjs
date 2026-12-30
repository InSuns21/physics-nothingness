import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="dual-null-bridge"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-bridge-switch]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await slider.fill('60');await expect(out).toContainText('I = 0.00 mA');
        await mode.selectOption('closed');await expect(out).toContainText('I = 88.24 mA');
        await slider.fill('40');await expect(out).toContainText('VP = 3.857 V');await expect(out).toContainText('I = 0.00 mA');
        await expect(player.locator('svg')).toHaveAttribute('aria-label',/電流計は零点/);
        await slider.press('ArrowLeft');await expect(player.locator('svg')).toHaveAttribute('aria-label',/QからP/);
        await slider.press('ArrowRight');await slider.press('ArrowRight');await expect(player.locator('svg')).toHaveAttribute('aria-label',/PからQ/);
        await expect(page.locator('mjx-merror')).toHaveCount(0);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('bridge-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('bridge-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(30);await play.click();
      }
      await mode.selectOption('closed');await slider.fill('40');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('I = 0.00 mA');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('bridge-print.png')});await page.emulateMedia({media:'screen'});
}
