import {expect} from '@playwright/test';
export default async function check({page,ready}){
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await ready(page);
    await expect(page.locator('#answer-2 figure svg[role="img"]')).toBeVisible();
    await expect(page.locator('#answer-4 figure svg[role="img"]')).toBeVisible();
    await expect(page.locator('#answer-5')).toContainText('10.0');
  }
  await page.emulateMedia({media:'print'});
  await expect(page.locator('#answer-4 figure svg[role="img"]')).toBeVisible();
  await page.emulateMedia({media:'screen'});
}
