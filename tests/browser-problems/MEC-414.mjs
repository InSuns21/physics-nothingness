import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const root=page.locator('[data-animation-kind="spring-ramp-launch"]'),angle=root.locator('[data-launch-angle]'),time=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await angle.fill('30');await expect(out).toContainText('飛距離=0.65 m');await expect(out).toContainText('Aまで=0.26 s');
  await time.fill('0.25');await expect(out).toContainText('ばね接触中');await time.fill('0.75');await expect(out).toContainText('飛行中');await time.fill('1');await expect(out).toContainText('着地');
  await angle.fill('45');await expect(out).toContainText('飛距離=0.54 m');
  await angle.fill('30');await time.fill('0.75');await root.screenshot({path:info.outputPath('mec-414-'+width+'.png')});
  await root.locator('[data-reset]').click();await time.press('ArrowRight');expect(Number(await time.inputValue())).toBeGreaterThan(0);await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-launch-device] svg')).toBeVisible();await expect(root.locator('[data-launch-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
