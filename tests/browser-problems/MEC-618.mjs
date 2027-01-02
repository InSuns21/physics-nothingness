import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="block-friction"]'),time=root.locator('[data-time]'),floor=root.locator('[data-floor]');
 await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await ready(page);
  await time.fill('0.5');await expect(root.locator('[data-state]')).toContainText('v = 0.200 m/s');
  await time.fill('1');await expect(root.locator('[data-state]')).toContainText('x = 0.080 m');await expect(root.locator('[data-state]')).toContainText('Q = 0.0641 J');
  await floor.fill('0.04');await expect(root.locator('[data-limit-state]')).toContainText('交互：全体');await expect(root.locator('[data-limit-state]')).toContainText('平行：全体');
  await floor.fill('0.10');await expect(root.locator('[data-limit-state]')).toContainText('平行：AとB');
  await floor.fill('0.70');await expect(root.locator('[data-limit-state]')).toContainText('交互：Aのみ 11.60 N');
  await root.screenshot({path:info.outputPath('mec-618-'+width+'.png')});
  await root.locator('[data-reset]').click();await expect(root.locator('[data-state]')).toContainText('x = 0.000 m');
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-block-motion] svg')).toBeVisible();await expect(root.locator('[data-block-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
