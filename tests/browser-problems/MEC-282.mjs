import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="mec-282"]'),time=root.locator('[data-time]'),k=root.locator('[data-k]'),radius=root.locator('[data-radius]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await radius.fill('0.30');await k.fill('6.2');await root.locator('[data-reset]').click();
  await expect(out).toContainText('張力 12.000 N');await time.fill('500');await expect(out).toContainText('張力 2.000 N');
  await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();
  await k.fill('5');await time.fill('500');await expect(out).toContainText('張力 0.000 N');
  await radius.fill('0.25');await k.fill('8');await expect(root.locator('[data-play]')).toBeDisabled();await expect(time).toBeDisabled();
  await radius.fill('0.30');await k.fill('6.2');await time.fill('500');
  await root.screenshot({path:info.outputPath('mec282-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('mec282-setup-'+width+'.png')});
  await page.locator('#answer-2 svg').first().screenshot({path:info.outputPath('mec282-force-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);
 await page.emulateMedia({media:'print'});await expect(time).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
