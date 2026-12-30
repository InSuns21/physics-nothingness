import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="bent-rod"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-bent-sixty]').click();
        await expect(out).toContainText('張力 = 30.00 N');
        await expect(out).toContainText('Rᵧ = 4.02 N');
        await expect(player.locator('[data-bent-arm]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('張力 = 15.00 N');
        await expect(out).toContainText('Rᵧ = 30.00 N');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
