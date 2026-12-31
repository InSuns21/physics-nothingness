import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="mec-583"]'),slider=root.locator('[data-time]'),trial=root.locator('[data-trial]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await trial.selectOption('rest');await slider.fill('0');await expect(out).toContainText('V = 0.000 m/s');
  await slider.fill('5');await expect(out).toContainText('V = 5.000 m/s');
  await trial.selectOption('fast');await expect(out).toContainText('加速度 = −'.replace('−','-'));await slider.fill('5');await expect(out).toContainText('V = 5.000 m/s');
  await expect(root.locator('[data-wedge-graphic] svg')).toBeVisible();await expect(root.locator('[data-wedge-graph] svg')).toBeVisible();
  await root.screenshot({path:info.outputPath('mec583-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-wedge-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
