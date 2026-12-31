import {expect} from '@playwright/test';
export default async function check({page,ready}){
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await ready(page);
  await expect(page.locator('svg[aria-label^="固定された入口出口"]')).toBeVisible();
  await expect(page.locator('svg[aria-label^="出口スリットの中心"]')).toBeVisible();
  await expect(page.locator('#answer-4')).toBeVisible();
 }
 await page.emulateMedia({media:'print'});
 await expect(page.locator('svg[aria-label^="固定された入口出口"]')).toBeVisible();
 await expect(page.locator('svg[aria-label^="出口スリットの中心"]')).toBeVisible();
 await page.emulateMedia({media:'screen'});
}