import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="beta-threshold"]'),exc=player.locator('[data-beta-excitation]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await exc.selectOption('0');await slider.fill('1.4');await expect(out).toContainText('陽電子放出 Q = 0.378 MeV（可能）');
        await exc.selectOption('0.45');await expect(out).toContainText('陽電子放出 Q = -0.072 MeV（不可）');await expect(player.locator('[data-beta-graphic] svg')).toBeVisible();
        await exc.selectOption('0');await slider.fill('1.022');await expect(out).toContainText('しきい値（不可）');
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.8');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(.8);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-beta-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
