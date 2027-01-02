import {expect} from '@playwright/test';
import {svgLabelOverlaps} from '../svg-label-overlap.mjs';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-370-diode-slope"]'),time=root.locator('[data-time]'),factor=root.locator('[data-threshold]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await factor.selectOption('1');await root.locator('[data-reset]').click();
  await expect(out).toContainText('終端速度 6.00 m/s');await time.fill('0.1');await expect(out).toContainText('電流 0.000 A');
  await time.fill('1');await expect(out).not.toContainText('電流 0.000 A');
  await factor.selectOption('2');await expect(time).toHaveValue('0');await expect(out).toContainText('開始時刻 0.40 s');
  await expect.poll(()=>svgLabelOverlaps(page,'#setup svg')).toEqual([]);
  await root.screenshot({path:info.outputPath('em370-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
