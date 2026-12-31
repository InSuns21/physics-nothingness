import {expect} from '@playwright/test';
export default async function check({page,ready}){
 for(const width of [1280,768,390]){
   await page.setViewportSize({width,height:844});await ready(page);
   await expect(page.locator('svg [data-spot="1"]')).toHaveCount(13);
   await expect(page.locator('svg[aria-label^="左から平行光"]')).toBeVisible();
   await expect(page.locator('#answer-3')).toBeVisible();
   await expect(page.locator('svg[aria-label^="三つの状態"]')).toBeVisible();
 }
 await page.emulateMedia({media:'print'});
 await expect(page.locator('svg[aria-label^="左から平行光"]')).toBeVisible();
 await expect(page.locator('svg[aria-label^="三つの状態"]')).toBeVisible();
 await page.emulateMedia({media:'screen'});
}
