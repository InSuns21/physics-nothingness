import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="bridge-capacitor-load"]'),time=root.locator('[data-time]'),load=root.locator('[data-load]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('容量電圧 2 V');await expect(root.locator('[data-bridge-switch]')).toHaveAttribute('d','M128 112H156M315 112H343');await expect(root.locator('[data-load-switch]')).toHaveAttribute('d','M210 158L237 145');
  await time.fill('1');await expect(out).toContainText('電荷 8 μC');await expect(root.locator('[data-bridge-switch]')).toHaveAttribute('d','M128 112L154 99M315 112L341 99');
  await time.fill('2');await expect(out).toContainText('孤立放電熱 8 μJ');await expect(root.locator('[data-load-switch]')).toHaveAttribute('d','M210 158H238');
  await time.fill('3');await expect(out).toContainText('容量電圧 1 V');await time.fill('5');await expect(out).toContainText('孤立放電熱 2 μJ');
  await load.fill('72');await expect(time).toHaveValue('0');await time.fill('3');await expect(out).toContainText('容量電圧 1.5 V');await expect(root.locator('[data-load-point]')).toBeVisible();
  await root.screenshot({path:info.outputPath('em048-animation-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('em048-setup-'+width+'.png')});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await time.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(time).toBeHidden();await expect(load).toBeHidden();await page.emulateMedia({media:'screen'});
}
