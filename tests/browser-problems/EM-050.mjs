import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-050"]'),phase=root.locator('[data-time]'),lambda=root.locator('[data-lambda]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);await lambda.fill('1');await expect(out).toContainText('電圧 0.200 V');await expect(out).toContainText('4.19 mJ');await lambda.fill('-1');await expect(out).toContainText('電流 -0.040 A');await lambda.fill('-0.25');await expect(out).toContainText('電流ゼロ');await phase.fill('0.25');await expect(out).toContainText('角度 90°');await root.screenshot({path:info.outputPath('em050-'+width+'.png')});}
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await phase.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(phase).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
