import {expect} from '@playwright/test';
export default async function check({page}){
 const player=page.locator('[data-animation-kind="rubber-carnot"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});
  await player.locator('[data-rubber-end]').click();
  await expect(out).toContainText('累積仕事 = 0.512 J');
  await expect(out).toContainText('累積吸熱 = 2.049 J');
  await expect(player.locator('[data-rubber-point]')).toBeVisible();
  await player.locator('[data-reset]').click();
  await expect(slider).toHaveValue('0');
  await expect(out).toContainText('累積仕事 = 0.000 J');
  await slider.fill('2');
  await expect(out).toContainText('温度 = 400.0 K');
  await expect(out).toContainText('長さ = 0.260 m');
 }
}
