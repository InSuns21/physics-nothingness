import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="crossed-plane-waves"]'),angle=player.locator('[data-crossed-angle]'),phase=player.locator('[data-crossed-phase]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.selectOption('30');await phase.selectOption('0');await expect(out).toContainText('節線間隔 0.1200 m');await slider.fill('0.2');await expect(out).toContainText('0.1200 m');await phase.selectOption('90');await expect(out).toContainText('移動 0.0300 m');await angle.selectOption('45');await expect(out).toContainText('0.0849 m');await angle.selectOption('0');await expect(out).toContainText('間隔なし');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
