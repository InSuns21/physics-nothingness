import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="accelerating-pulse-source"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0.7');await expect(out).toContainText('左受信 1 回 / 右受信 2 回');
        await expect(player.locator('[data-pulse-wave="1"]')).toHaveAttribute('cx','222.375');
        await slider.fill('1.2');await expect(out).toContainText('左受信 2 回 / 右受信 3 回');
        await slider.fill('2.32');await expect(out).toContainText('左受信 5 回 / 右受信 5 回');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await player.screenshot({path:info.outputPath('accelerating-pulse-source-'+width+'.png')});
      }
      await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
