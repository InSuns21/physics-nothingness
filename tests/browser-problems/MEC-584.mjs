import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const root=page.locator('[data-animation-kind="central-drag-comparison"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await root.locator('[data-reset]').click();await expect(out).toContainText('q=0.000');
  const x0=await root.locator('[data-drag-ball="spring"]').getAttribute('cx');
  await slider.fill('0.1');await expect(out).toContainText('ばね：半径比=0.975、速さ比=0.975');await expect(out).toContainText('衛星：半径比=0.909、速さ比=1.049');
  expect(await root.locator('[data-drag-ball="spring"]').getAttribute('cx')).not.toBe(x0);
  await root.screenshot({path:info.outputPath('mec-584-'+width+'.png')});
  await root.locator('[data-reset]').click();await slider.press('ArrowRight');expect(Number(await slider.inputValue())).toBeGreaterThan(0);
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-drag-device] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
