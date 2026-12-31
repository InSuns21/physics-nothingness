import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await ready(page);
  await expect(page.locator('h1')).toContainText('おにいさん');
  await expect(page.locator('#column summary')).toHaveText('このおにいさんは、本当は何がしたかったのか');
  await expect(page.locator('#setup svg')).toBeVisible();
  await expect(page.locator('#answer-3 svg')).toBeVisible();
  await expect(page.locator('#answer-5')).toContainText('瞬間');
  await page.locator('#setup svg').screenshot({path:info.outputPath('em157-setup-'+width+'.png')});
  await page.locator('#answer-3 svg').screenshot({path:info.outputPath('em157-graph-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(page.locator('#setup svg')).toBeVisible();await expect(page.locator('#answer-3 svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
