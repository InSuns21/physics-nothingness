import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const a=page.locator('[data-animation-kind="two-film-spring"]'),slider=a.locator('[data-time]'),out=a.locator('[data-state]'),play=a.locator('[data-play]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await a.scrollIntoViewIfNeeded();await ready(page);
  await a.locator('[data-reset]').click();await expect(out).toContainText('変位 0.00 cm');
  await slider.fill(String(Math.PI/10));await expect(out).toContainText('変位 2.00 cm');await expect(out).toContainText('速度 0.000 m/s');
  await a.screenshot({path:info.outputPath('two-film-'+width+'.png')});
  await a.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
  await page.emulateMedia({media:'print'});await expect(a.locator('[data-film-graphic] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
 }
}
