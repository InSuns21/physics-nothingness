import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-022"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await ready(page);await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('角速度 0.00 rad/s');const x0=+(await root.locator('[data-piston]').getAttribute('x'));
  await slider.fill('1');await expect(out).toContainText('A 0.80 L・24.30 kPa');await expect(out).toContainText('角速度 7.04 rad/s');await expect(out).toContainText('遠心力の仕事 10.12 J');await expect(out).toContainText('Bへの熱 15.20 J');
  expect(+(await root.locator('[data-piston]').getAttribute('x'))).toBeGreaterThan(x0);
  await expect(root.locator('[data-thm022-graphic] svg')).toBeVisible();await expect(root.locator('[data-thm022-graph] svg')).toBeVisible();expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await page.locator('#setup svg').screenshot({path:info.outputPath('thm022-setup-'+width+'.png')});await page.locator('#answer-1 svg').screenshot({path:info.outputPath('thm022-force-'+width+'.png')});await page.locator('#answer-4 svg').screenshot({path:info.outputPath('thm022-graph-'+width+'.png')});await root.screenshot({path:info.outputPath('thm022-animation-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-thm022-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await root.locator('[data-thm022-graphic] svg').screenshot({path:info.outputPath('thm022-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
