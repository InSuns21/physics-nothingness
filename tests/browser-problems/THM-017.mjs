import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-017"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');
 await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('A 120.0 kPa');
  const y0=await root.locator('[data-piston="B"]').getAttribute('y');
  await slider.fill('10');await expect(out).toContainText('液面 10.0 m');await expect(out).toContainText('熱 41.50 kJ');
  const surface=await root.locator('[data-liquid-surface]').getAttribute('d'),y10=await root.locator('[data-piston="B"]').getAttribute('y'),a10=await root.locator('[data-piston="A"]').getAttribute('y');
  await slider.fill('14');await expect(out).toContainText('隙間 4.0 m');await expect(out).toContainText('熱 58.50 kJ');
  expect(await root.locator('[data-liquid-surface]').getAttribute('d')).toBe(surface);
  const y14=await root.locator('[data-piston="B"]').getAttribute('y'),a14=await root.locator('[data-piston="A"]').getAttribute('y');
  expect(+y14).toBeLessThan(+y10);expect(+y10).toBeLessThan(+y0);expect(+a10-+a14).toBeCloseTo(+y10-+y14);
  await expect(root.locator('[data-thm017-graph] svg')).toBeVisible();
  expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await root.screenshot({path:info.outputPath('thm017-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-thm017-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
