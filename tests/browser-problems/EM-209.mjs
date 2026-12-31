import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="capacitor-heat-209"]'),time=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('電荷 72 μC');await time.fill('1');await expect(out).toContainText('手の仕事 -144 μJ');await time.fill('3');await expect(out).toContainText('累積熱 720 μJ');
  await time.fill('5');await expect(out).toContainText('静電エネルギー 94.5 μJ');await expect(root.locator('[data-plate]')).toHaveCount(3);await time.fill('6');await expect(out).toContainText('電荷 -2, -2, -2 μC');await expect(out).toContainText('累積熱 93 μJ');
  await root.screenshot({path:info.outputPath('em209-animation-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('em209-setup-'+width+'.png')});
  await time.fill('7');await expect(root.locator('[data-final-branch]')).toBeVisible();await expect(out).toContainText('累積熱 94.5 μJ');await expect(out).toContainText('静電エネルギー 0 μJ');
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(time).toBeHidden();await page.emulateMedia({media:'screen'});
}
