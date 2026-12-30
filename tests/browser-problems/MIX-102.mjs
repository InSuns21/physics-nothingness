import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="thermo-optic-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('縞の移動量 = 0.0000');
        await slider.fill('20');
        await expect(out).toContainText('縞の移動量 = 8.0000');
        await expect(out).toContainText('二次項 = 0.720 nm');
        await expect(player.locator('svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
}
