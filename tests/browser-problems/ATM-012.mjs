import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="photon-arrival"]'),pos=player.locator('[data-position]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await pos.fill('0.12');await expect(out).toContainText('時刻差 A − B = 0.80 ns');
        await slider.fill('1.1');await expect(player.locator('[data-photon-graphic] svg')).toBeVisible();await expect(out).toContainText('Bへの飛行時間 = 1.10 ns');
        await pos.fill('-0.12');await expect(out).toContainText('時刻差 A − B = -0.80 ns');await expect(slider).toHaveValue('0');
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-photon-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
