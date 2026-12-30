import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="string-packets"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await expect(out).toContainText('t = -0.25 s');
      await slider.fill('0.5');await expect(out).toContainText('t = 0.50 s');
      await slider.fill('1');await expect(out).toContainText('t = 1.00 s');
      await player.locator('[data-reset]').click();await expect(out).toContainText('t = -0.25 s');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(-.25);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
