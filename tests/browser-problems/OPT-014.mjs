import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="concave-mirror"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await expect(out).toContainText('b = 60.0 cm');
      await slider.fill('20');await expect(out).toContainText('平行光');
      await slider.fill('15');await expect(out).toContainText('正立虚像');
      await expect(player.locator('[data-mirror-paper]')).toHaveCount(0);
      await slider.fill('25');await expect(out).toContainText('紙の可動範囲外');
      await player.locator('[data-reset]').click();await expect(out).toContainText('b = 60.0 cm');
      await expect(player.locator('[data-mirror-paper]')).toHaveCount(1);
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(30);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
