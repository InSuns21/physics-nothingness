import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="movable-pulley"]'),slider=player.locator('[data-time]'),ratio=player.locator('[data-pulley-ratio]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await ratio.selectOption('3');await slider.fill('0.4');await expect(out).toContainText('x = 0.112 m / y = -0.224 m');await expect(out).toContainText('T = 25.20 N');
        await ratio.selectOption('1');await expect(out).toContainText('a = -1.96');await ratio.selectOption('2');await expect(out).toContainText('a = 0.00');
        await ratio.selectOption('3');await slider.fill('0.4');await player.screenshot({path:info.outputPath('movable-pulley-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
      await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
