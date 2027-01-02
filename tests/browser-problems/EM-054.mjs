import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="diode-ladder"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('下側電圧 0 V');
  await expect(root.locator('[data-diode="1"]')).toHaveAttribute('stroke','#1965a3');
  await slider.fill('1');await expect(out).toContainText('A₁ 1 V');await expect(out).toContainText('下側電圧 2 V');
  await expect(root.locator('[data-diode="2"]')).toHaveAttribute('stroke','#1965a3');
  await slider.fill('3');await expect(out).toContainText('下側電圧 2.667 V');
  await root.screenshot({path:info.outputPath('em054-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em054-setup-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('svg')).toBeVisible();await root.screenshot({path:info.outputPath('em054-print.png')});await page.emulateMedia({media:'screen'});
}
