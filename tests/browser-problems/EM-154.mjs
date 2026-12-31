import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="diamond-capacitor"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await slider.fill('0');await expect(out).toContainText('容量 2.250 nF');await expect(out).toContainText('接続時 0.000 mN');
  await slider.fill('0.1');await expect(out).toContainText('容量 2.025 nF');await expect(out).toContainText('接続時 -0.090 mN');
  await slider.fill('-0.2');await expect(out).toContainText('容量 1.800 nF');
  await root.locator('[data-reset]').click();await expect(out).toContainText('変位 8.0 cm');
  await root.screenshot({path:info.outputPath('em-154-'+width+'.png')});
  await slider.press('ArrowLeft');await expect.poll(async()=>Number(await slider.inputValue())).toBeLessThan(.08);
  await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeLessThan(.079);await play.click();await expect(play).toHaveText('再生');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
