import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-023"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('1.00 L');await expect(out).toContainText('0.75 L');
  const x=+(await root.locator('[data-piston="spring"]').getAttribute('x'));
  await slider.fill('1');await expect(out).toContainText('246.0 J');await expect(out).toContainText('60.0 J');
  const a=+(await root.locator('[data-piston="spring"]').getAttribute('x')),b=+(await root.locator('[data-piston="plain"]').getAttribute('x'));
  expect(a).toBeGreaterThan(x);expect(a).toBeCloseTo(b);
  expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await root.screenshot({path:info.outputPath('thm023-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
