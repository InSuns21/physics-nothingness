import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-155"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('速度 0.000 m/s');
  await slider.fill('0.025');await expect(out).toContainText('時間 0.025 s');
  await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(root.locator('[data-graph] svg')).toBeVisible();
  await root.screenshot({path:info.outputPath('em155-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em155-setup-'+width+'.png')});
  await page.locator('#answer-1 svg').first().screenshot({path:info.outputPath('em155-force-'+width+'.png')});
  await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('em155-graph-'+width+'.png')});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('em155-print.png')});await page.emulateMedia({media:'screen'});
}
