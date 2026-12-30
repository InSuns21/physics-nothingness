import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="mixed-decay"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('合計 = 420.0');
        await slider.fill('20');await expect(out).toContainText('合計 = 180.0');
        await slider.fill('60');await expect(out).toContainText('X = 2.5');await expect(out).toContainText('合計 = 52.5');
        await expect(player.locator('[data-decay-graph] svg')).toBeVisible();
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-decay-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
