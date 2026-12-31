import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
  const root=page.locator('[data-animation-kind="shm-113"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
  for(const width of [390,768,1280]){
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await root.locator('[data-reset]').click();await expect(out).toContainText('投球・飛行');
    await slider.fill('0.08');await expect(out).toContainText('捕球後・たるみ');
    await slider.fill('0.30');await expect(out).toContainText('張力あり');
    await slider.fill('0.75');await expect(out).toContainText('再びたるみ');
    await slider.fill('1');await expect(out).toContainText('台車衝突');await expect(out).toContainText('間隔 = 0.00 m');
    await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();
    await root.screenshot({path:info.outputPath('shm-113-'+width+'.png')});
    await root.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  }
  await slider.fill('0.3');await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(play).toBeHidden();await root.screenshot({path:info.outputPath('shm-113-print.png')});await page.emulateMedia({media:'screen'});
}
