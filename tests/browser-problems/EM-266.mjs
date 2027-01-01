import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-266-dynamo"]'),v=root.locator('[data-speed]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await v.fill('0');await expect(out).toContainText('平均電力 = 0.00 W');await expect(slider).toBeDisabled();
  await v.fill('3');await expect(out).toContainText('平均電力 = 1.50 W');await expect(out).toContainText('50.0%');
  await slider.fill('0.125');await expect(root.locator('[data-rotor] svg g').first()).toHaveAttribute('transform','rotate(45 180 75)');
  await v.fill('9');await expect(out).toContainText('平均電力 = 2.70 W');await expect(out).toContainText('90.0%');
  await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('停止');await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await root.screenshot({path:info.outputPath('dynamo-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
