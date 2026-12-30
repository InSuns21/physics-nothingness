import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="two-body-decay"]'),ratio=player.locator('[data-mass-ratio]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await ratio.selectOption('50');await slider.fill('1');await expect(out).toContainText('放出核 K = 5.000 MeV');await expect(player.locator('[data-decay-graphic] svg')).toBeVisible();
        await ratio.selectOption('1');await expect(out).toContainText('娘核 K = 2.550 MeV');await expect(slider).toHaveValue('0');
      }
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-decay-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
