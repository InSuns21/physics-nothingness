import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="microscopic-thermopower"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('古典電圧 517.5 μV');await expect(out).toContainText('0.01961 Pa');
  await slider.fill('0');await expect(out).toContainText('定常圧力差 0.00000 Pa');await expect(out).toContainText('古典電圧 0.0 μV');
  await slider.fill('24');await expect(out).toContainText('古典電圧 1035.0 μV');await expect(out).toContainText('10.40 μV');
  await expect(root.locator('[data-classical-point]')).toBeVisible();
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await root.screenshot({path:info.outputPath('microscopic-thermopower-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(12);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
