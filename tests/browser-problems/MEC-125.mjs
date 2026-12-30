import {expect} from '@playwright/test';
export default async function check({page,ready}){
 const root=page.locator('[data-animation-kind="capillary-rise"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),select=root.locator('[data-cap-radius]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('h = 12.0 mm');
  const before=await root.locator('[data-cap-point]').getAttribute('cy');
  await slider.fill('120');await expect(out).toContainText('h = -6.0 mm');await expect(out).toContainText('圧力差 = -60.0 Pa');await expect(root.locator('[data-cap-point]')).not.toHaveAttribute('cy',before);
  await select.selectOption('0.5');await expect(out).toContainText('h = -12.0 mm');
  await slider.fill('90');await expect(out).toContainText('h = 0.0 mm');
  await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await expect(select).toHaveValue('1');await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-cap-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
