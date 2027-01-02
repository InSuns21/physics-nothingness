import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-371"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
   await page.setViewportSize({width,height:844});await ready(page);await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
   for(const [t,heat] of [['1','7.1'],['3','35.7'],['6','100.0']]){await slider.fill(t);await expect(out).toContainText('累積発熱 '+heat+' %');await expect(out).toContainText('速さ 0.00');}
   await root.screenshot({path:info.outputPath('em371-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('em371-setup-'+width+'.png')});await page.locator('#answer-2 svg').first().screenshot({path:info.outputPath('em371-graph-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
