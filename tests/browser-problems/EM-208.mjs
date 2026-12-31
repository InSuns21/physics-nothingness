import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844}); await ready(page);
  await expect(page.locator('h1')).toContainText('円筒に並べた金属棒を回し続けるおじさん');
  await expect(page.locator('#setup svg')).toBeVisible();
  await expect(page.locator('#answer-3 svg')).toBeVisible();
  await expect(page.locator('#answer-4 svg')).toBeVisible();
  await page.locator('#setup svg').screenshot({path:info.outputPath('em208-setup-'+width+'.png')});
  await page.locator('#answer-3 svg').screenshot({path:info.outputPath('em208-graph-'+width+'.png')});
  await page.locator('#answer-4 svg').screenshot({path:info.outputPath('em208-circuit-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(page.locator('#setup svg')).toBeVisible();await expect(page.locator('#answer-3 svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
