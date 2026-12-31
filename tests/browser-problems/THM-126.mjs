import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-126"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await ready(page);await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('温度 300.000 K');await expect(out).toContainText('外圧 45.00 kPa');
  await slider.fill('0.05');await expect(out).toContainText('半径 101.0 mm');await expect(out).toContainText('温度 298.526 K');await expect(out).toContainText('外圧 42.59 kPa');
  const start=+(await root.locator('[data-shell]').getAttribute('r'));await slider.fill('1');await expect(out).toContainText('半径 120.0 mm');expect(+(await root.locator('[data-shell]').getAttribute('r'))).toBeGreaterThan(start);await expect(root.locator('[data-graph] svg')).toBeVisible();
  await page.locator('#setup svg').screenshot({path:info.outputPath('thm126-setup-'+width+'.png')});await root.screenshot({path:info.outputPath('thm126-animation-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-device] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
