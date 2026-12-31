import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="mec-281"]'),slider=root.locator('[data-time]'),mode=root.locator('[data-mode]'),e=root.locator('[data-e]'),alpha=root.locator('[data-alpha]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('single');await expect(e).toBeDisabled();await expect(alpha).toBeDisabled();await slider.fill('1000');await expect(out).toContainText('たるんだまま最高点');
  await mode.selectOption('collision');await expect(e).toBeEnabled();await alpha.fill('0.25');await e.fill('0');await slider.fill('1000');await expect(out).not.toContainText('上側のピンに到達');
  await e.fill('0.5');await slider.fill('1000');await expect(out).toContainText('上側のピンに到達');await expect(out).toContainText('張力 0.020 N');
  await expect(root.locator('[data-motion] svg')).toBeVisible();await alpha.fill('0.5');await slider.fill('1000');await expect(out).not.toContainText('上側のピンに到達');await alpha.fill('0.25');await slider.fill('1000');
  await root.screenshot({path:info.outputPath('mec281-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('mec281-setup-'+width+'.png')});
  await page.locator('#answer-1 svg').first().screenshot({path:info.outputPath('mec281-force-'+width+'.png')});
  await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('mec281-graph-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
 await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-motion] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
