import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="thermocouple-circuit"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('端子 0.10 mV');await expect(out).toContainText('内部発熱 0.855 μW');
  await slider.fill('15');await expect(out).toContainText('端子 0.00 mV');await expect(out).toContainText('I₁ 0.60 mA');await expect(root.locator('[data-current="load"]')).toHaveAttribute('data-direction','zero');
  await root.locator('[data-load]').selectOption('open');await expect(out).toContainText('内部発熱 1.080 μW');
  await slider.fill('30');await expect(out).toContainText('端子 -0.40 mV');await expect(root.locator('[data-current="load"]')).toHaveAttribute('data-direction','zero');
  await root.locator('[data-load]').selectOption('2');await expect(out).toContainText('端子 -0.30 mV');await expect(root.locator('[data-current="load"]')).toHaveAttribute('data-direction','up');
  await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await root.screenshot({path:info.outputPath('thermocouple-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(10);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
