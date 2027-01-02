import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
  const root=page.locator('[data-animation-kind="shm-682"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await root.locator('[data-reset]').click();await expect(out).toContainText('変位 0.00 mm');
    await slider.fill('0.25');await expect(out).toContainText('変位 4.00 mm');await expect(out).toContainText('周期 1.26 s');
    await root.locator('[data-ratio]').selectOption('0.04');await expect(out).toContainText('変位 8.00 mm');
    await slider.fill('0.5');await expect(out).toContainText('変位 0.00 mm');
    await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();
    await root.screenshot({path:info.outputPath('shm682-'+width+'.png')});
    await page.locator('#setup svg').first().screenshot({path:info.outputPath('shm682-setup-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await root.screenshot({path:info.outputPath('shm682-print.png')});await page.emulateMedia({media:'screen'});
}
