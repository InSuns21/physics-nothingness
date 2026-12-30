import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="single-slit"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await expect(out).toContainText('中央明部幅 6.00 mm');
      await slider.fill('0.15');await expect(out).toContainText('中央明部幅 12.00 mm');
      await expect(player.locator('[data-slit-dark]')).toHaveCount(2);
      await player.locator('[data-reset]').click();await expect(out).toContainText('中央明部幅 6.00 mm');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeLessThan(.30);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
