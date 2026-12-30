import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-037"]'),slider=root.locator('[data-time]'),mode=root.locator('[data-mode]'),dir=root.locator('[data-dir]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('quadratic');await dir.selectOption('1');await root.locator('[data-reset]').click();
  await expect(out).toContainText('左 -2.000 mV');await expect(out).toContainText('右 -4.000 mV');await expect(out).toContainText('差 2.000 mV');
  await slider.fill('0.2');await expect(out).toContainText('右 -6.000 mV');await expect(out).toContainText('差 2.000 mV');
  await dir.selectOption('-1');await expect(out).toContainText('差 -2.000 mV');
  await mode.selectOption('linear');await expect(out).toContainText('左 3.000 mV');await expect(out).toContainText('差 0.000 mV');
  await mode.selectOption('uniform');await expect(out).toContainText('左 0.000 mV');
  await dir.selectOption('0');await expect(play).toBeDisabled();
  await dir.selectOption('1');await mode.selectOption('quadratic');await root.locator('[data-reset]').click();
  await root.screenshot({path:info.outputPath('em037-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em037-setup-'+width+'.png')});
  await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('em037-graph-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('em037-print.png')});await page.emulateMedia({media:'screen'});
}
