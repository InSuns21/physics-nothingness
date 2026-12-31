import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-021"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');
 await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('105.00 kPa');
  const y0=await root.locator('[data-piston="main"]').getAttribute('y');
  await slider.fill('1');await expect(out).toContainText('525.00 J');const y1=await root.locator('[data-piston="main"]').getAttribute('y');expect(+y1).toBeLessThan(+y0);
  await slider.fill('2');expect(await root.locator('[data-piston="main"]').getAttribute('y')).toBe(y1);
  await slider.fill('3');await expect(out).toContainText('101.25 kPa');
  await slider.fill('4');await expect(out).toContainText('9.38 J');expect(await root.locator('[data-piston="main"]').getAttribute('y')).toBe(y0);
  await expect(root.locator('[data-thm021-graph] svg')).toBeVisible();expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await root.screenshot({path:info.outputPath('thm021-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-thm021-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
