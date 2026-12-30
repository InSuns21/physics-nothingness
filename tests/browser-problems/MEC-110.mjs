import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="orthogonal-wall"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await player.locator('[data-wall-b]').selectOption('8');await expect(out).toContainText('X → Y');
        await slider.fill('1');await expect(out).toContainText('位置 (3.00, 4.00) m');await expect(out).toContainText('速度 (-1.50, 4.00) m/s');
        await slider.fill('2');await expect(out).toContainText('位置 (1.50, 8.00) m');
        await slider.fill('3');await expect(out).toContainText('位置 (0.00, 5.00) m');await expect(out).toContainText('減少エネルギー 1.38 J');
        await player.screenshot({path:info.outputPath('orthogonal-wall-'+width+'.png')});
        await player.locator('[data-wall-b]').selectOption('2');await expect(out).toContainText('Y → X');await slider.fill('3');await expect(out).toContainText('位置 (0.00, -5.50) m');await expect(out).toContainText('速度 (-1.50, -3.00) m/s');
        await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
