import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="meter-burden"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [390,768,1280]){
 await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await ready(page);
 await root.locator('[data-reset]').click();await expect(out).toContainText('低 6.00 mA / 高 8.00 mA / 計器なし 12.75 mA');
 await slider.fill('20');await expect(out).toContainText('X = 20.0 Ω');await expect(out).toContainText('計器なし 5.10 mA');
 await root.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');
 await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(8);
 await play.click();await expect(play).toHaveText('再生');await root.locator('[data-reset]').click();
 await root.screenshot({path:info.outputPath('meter-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-meter-device] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
