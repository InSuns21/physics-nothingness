import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="piston-charge-pump"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('充電終了');await expect(root.locator('[data-battery-contact]')).toHaveCount(1);
  await slider.fill('1');await expect(out).toContainText('可動極板 6 V');await expect(out).toContainText('孤立拡張仕事 18 μJ');await expect(root.locator('[data-battery-contact],[data-recipient-contact]')).toHaveCount(0);
  await slider.fill('2');await expect(out).toContainText('受取 1.5 V');await expect(out).toContainText('移送熱 27 μJ');await expect(root.locator('[data-recipient-contact]')).toHaveCount(1);
  await slider.fill('3');await expect(out).toContainText('孤立戻し終了');await expect(root.locator('[data-battery-contact],[data-recipient-contact]')).toHaveCount(0);
  await slider.fill('6');await expect(out).toContainText('受取 2.625 V');
  await expect(root.locator('[data-voltage-point]')).toBeVisible();
  await root.screenshot({path:info.outputPath('em046-animation-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('em046-setup-'+width+'.png')});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
}
