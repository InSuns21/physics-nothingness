import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="series-impulse"]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-peak]').click();
        await expect(out).toContainText('全伸び 0.250 m');
        await expect(out).toContainText('ばね1 0.167 m');
        await expect(out).toContainText('ばね2 0.083 m');
        const ground=await player.locator('[data-series-cart]').first().getAttribute('transform');
        await player.locator('[data-trial]').selectOption('cm');
        await expect(player.locator('[data-series-cart]').first()).not.toHaveAttribute('transform',ground);
        await player.locator('[data-trial]').selectOption('ground');
        await player.screenshot({path:info.outputPath('series-impulse-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('全伸び 0.000 m');
        await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();
      }
      await player.locator('[data-peak]').click();await page.emulateMedia({media:'print'});
      await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();
      await page.emulateMedia({media:'screen'});
}
