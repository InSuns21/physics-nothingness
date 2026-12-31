import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-045"]'),slider=root.locator('[data-time]'),shape=root.locator('[data-a]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
 await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
 await shape.fill('0.1');await root.locator('[data-reset]').click();await expect(out).toContainText('速さ 0.000 m/s');
 await slider.fill('1');await expect(out).toContainText('終端速度 0.444 m/s');await expect(out).toContainText('電流 0.667 A');await expect(out).toContainText('発熱率 0.044 W');
 await shape.fill('0.2');await expect(out).toContainText('終端速度 0.250 m/s');await expect(out).toContainText('電流 0.500 A');
 await root.screenshot({path:info.outputPath('em045-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('em045-setup-'+width+'.png')});await page.locator('#answer-2 svg').first().screenshot({path:info.outputPath('em045-force-'+width+'.png')});await page.locator('#answer-4 svg').first().screenshot({path:info.outputPath('em045-graph-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('em045-print.png')});await page.emulateMedia({media:'screen'});
}
