import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const player=page.locator('[data-animation-kind="arc-bounce-slide"]'),out=player.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});
  await player.locator('[data-free-limit]').click();
  await expect(out).toContainText('t = 1.20 s');
  await expect(out).toContainText('自由：滑走 / x 3.60 m');
  await expect(out).toContainText('台の変位 1.20 m');
  await player.locator('[data-fixed-limit]').click();
  await expect(out).toContainText('固定：滑走 / x 5.40 m');
  await player.locator('[data-arc-end]').click();
  await expect(out).toContainText('自由：D到達 / x 6.00 m');
  await expect(player.locator('[data-arc-ball="free"]')).toBeVisible();
  await player.locator('[data-reset]').click();
  await expect(out).toContainText('t = 0.00 s');
 }
 await page.emulateMedia({media:'print'});
 await expect(player.locator('svg')).toBeVisible();
 await page.emulateMedia({media:'screen'});
}
