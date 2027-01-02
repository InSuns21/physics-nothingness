import {expect} from '@playwright/test';
import {svgLabelOverlaps} from '../svg-label-overlap.mjs';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-268-slope"]'),res=root.locator('[data-resistance]'),time=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await res.selectOption('1');await root.locator('[data-reset]').click();await expect(out).toContainText('終端速度 0.60 m/s');
  await time.fill('0.1');await expect(out).toContainText('速度 0.379 m/s');
  await res.selectOption('2');await expect(time).toHaveValue('0');await expect(out).toContainText('緩和時間 0.20 s');
  await time.fill('0.2');await expect(out).toContainText('速度 0.759 m/s');
  await expect.poll(()=>svgLabelOverlaps(page,'#setup svg')).toEqual([]);
  await root.screenshot({path:info.outputPath('em268-'+width+'.png')});
  await root.locator('[data-reset]').click();await expect(time).toHaveValue('0');
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
