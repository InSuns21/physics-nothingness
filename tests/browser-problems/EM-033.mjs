import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="capacitor-stability"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-stability-mode]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('critical');await slider.fill('0.5');await expect(out).toContainText('静電力 16.00 μN');await expect(out).toContainText('合力 2.50 μN');
  await mode.selectOption('charge');await expect(out).toContainText('電荷 60.00 pC');await expect(out).toContainText('合力 -4.50 μN');
  await expect(player.locator('[data-stability-plate]')).toHaveAttribute('x','228');await player.screenshot({path:info.outputPath('em-033-'+width+'.png')});
  await player.locator('[data-reset]').click();await expect(out).toContainText('変位 0.00 μm');
  await slider.press('ArrowRight');await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
  await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
