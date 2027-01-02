import {expect} from '@playwright/test';
import {svgLabelOverlaps} from '../svg-label-overlap.mjs';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-369-quadrupole"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  expect(await svgLabelOverlaps(page)).toEqual([]);
  await root.locator('[data-setting]').selectOption('1');await root.locator('[data-height]').fill('1');await slider.fill('1');
  await expect(out).toContainText('P = 0.00 mm / Q = 0.00 mm');await expect(out).toContainText('1.00 mm');
  await root.locator('[data-setting]').selectOption('2');await expect(out).toContainText('0.67 mm');
  await slider.fill('0');await expect(out).toContainText('P = 1.00 mm / Q = 1.00 mm');
  await root.locator('[data-height]').fill('0.5');await expect(out).toContainText('P = 0.50 mm / Q = 0.50 mm');
  await slider.fill('1');await expect(out).toContainText('P = 0.00 mm / Q = 0.00 mm');
  await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await root.screenshot({path:info.outputPath('quad-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-quad-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
