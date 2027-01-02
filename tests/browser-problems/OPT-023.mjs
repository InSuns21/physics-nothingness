import {expect} from '@playwright/test';
export default async function check({page,ready}){
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await ready(page);
    await expect(page.locator('svg[aria-label^="同心円状の四つの開口"]')).toBeVisible();
    await expect(page.locator('svg[aria-label^="同心円状の四つの開口"] circle[stroke], svg[aria-label^="同心円状の四つの開口"] g[stroke="white"] circle')).toHaveCount(4);
    await expect(page.locator('svg[aria-label^="二つのスリット対"]')).toBeVisible();
    await expect(page.locator('#answer-5')).toBeVisible();
  }
  await page.emulateMedia({media:'print'});
  await expect(page.locator('svg[aria-label^="同心円状の四つの開口"]')).toBeVisible();
  await expect(page.locator('svg[aria-label^="二つのスリット対"]')).toBeVisible();
  await page.emulateMedia({media:'screen'});
}
