import {expect} from '@playwright/test';
export default async function check({page,ready}){
 const player=page.locator('[data-animation-kind="cd-rings"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
 for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
 await expect(out).toContainText('1次 24.0–34.9 mm');
 await expect(out).toContainText('2次 46.2–60.0 mm');
 await slider.fill('160');await expect(player.locator('[data-ring-order]')).toHaveCount(1);
 await player.locator('[data-reset]').click();await expect(slider).toHaveValue('80');
 await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(80);
 await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
 await player.locator('[data-reset]').click();
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
