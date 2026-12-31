import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-024"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');
 await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('気体 450.0 K');await expect(out).toContainText('金属球 450.0 K');
  const y0=Number(await root.locator('[data-piston]').getAttribute('y'));
  await slider.fill('50');await expect(out).toContainText('気体 200.0 K');await expect(out).toContainText('上室 0.0 kPa');
  const y1=Number(await root.locator('[data-piston]').getAttribute('y')),ball=await root.locator('[data-metal-ball]').getAttribute('cy');
  await slider.fill('100');await expect(out).toContainText('気体 257.3 K');await expect(out).toContainText('金属球 257.3 K');await expect(out).toContainText('受熱 282.0 J');
  expect(Number(await root.locator('[data-piston]').getAttribute('y'))).toBeLessThan(y1);expect(y1).toBeLessThan(y0);expect(await root.locator('[data-metal-ball]').getAttribute('cy')).toBe(ball);
  await expect(root.locator('[data-thm024-graph] svg')).toBeVisible();
  expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await root.screenshot({path:info.outputPath('thm024-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-thm024-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
