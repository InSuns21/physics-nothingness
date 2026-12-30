import {expect} from '@playwright/test';
export default async function check({page,ready}){
 const root=page.locator('[data-animation-kind="capacitive-rod"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),select=root.locator('[data-rod-capacity]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await ready(page);
  await select.selectOption('2');await root.locator('[data-reset]').click();await expect(out).toContainText('T = 1.571 s');await expect(out).toContainText('弾性 = 0.080 J');
  const before=await root.locator('[data-rod-bar]').getAttribute('x');
  await slider.fill('0.393');await expect(out).toContainText('K = 0.040 J');await expect(out).toContainText('静電 = 0.040 J');await expect(root.locator('[data-rod-bar]')).not.toHaveAttribute('x',before);
  await select.selectOption('6');await expect(out).toContainText('T = 2.221 s');await slider.fill('0.555');await expect(out).toContainText('K = 0.020 J');await expect(out).toContainText('静電 = 0.060 J');
  await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-rod-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
