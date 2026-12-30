import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="thermal-resonance"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('L₁ = 0.1615 m');
        await expect(out).toContainText('間隔 = 0.3430 m');
        await player.locator('[data-resonance-e]').selectOption('0.015');
        await expect(out).toContainText('L₁ = 0.1565 m');
        await expect(out).toContainText('間隔 = 0.3430 m');
        await player.locator('[data-resonance-forty]').click();
        await expect(out).toContainText('音速 = 354.51 m/s');
        await expect(player.locator('[data-resonance-gap]')).toBeVisible();
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
