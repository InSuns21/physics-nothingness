import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-156"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('C1 1.92 nC');
  await slider.fill('10');await expect(out).toContainText('C1 3.84 nC');await expect(out).toContainText('電流 192 pA');
  await root.locator('[data-motion] svg').screenshot({path:info.outputPath('em156-motion-'+width+'.png')});
  await root.locator('[data-graph] svg').screenshot({path:info.outputPath('em156-graph-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em156-setup-'+width+'.png')});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
