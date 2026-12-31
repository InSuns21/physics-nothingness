import {expect} from '@playwright/test';
export default async function check({page,ready}){
 const root=page.locator('[data-animation-kind="cube-pendulum"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await ready(page);
  await expect(page.locator('#setup').getByRole('img')).toBeVisible();
  await expect(page.locator('#q-3').getByRole('img')).toBeVisible();
  await expect(page.locator('#q-4').getByRole('img')).toBeVisible();
  await root.scrollIntoViewIfNeeded();
  await root.locator('[data-reset]').click();
  await expect(out).toContainText('全振幅の条件 成立');
  const before=await root.locator('[data-ball]').getAttribute('cx');
  await slider.fill('63');await expect(root.locator('[data-ball]')).not.toHaveAttribute('cx',before);
  await root.locator('[data-ratio]').fill('75');await expect(out).toContainText('壁の糸は張れない');
  await slider.fill('-63');await expect(out).toContainText('張力条件成立');
  await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
 }
 await page.emulateMedia({media:'print'});await expect(root.getByRole('img')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
