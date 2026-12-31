import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-020"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await ready(page);await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('両ピストン自由');const x0=+(await root.locator('[data-piston="left"]').getAttribute('x'));
  await root.locator('[data-lock-stage]').click();await expect(out).toContainText('左固定');await expect(out).toContainText('固定力 0.0 N');
  const x1=+(await root.locator('[data-piston="left"]').getAttribute('x')),xR=+(await root.locator('[data-piston="right"]').getAttribute('x'));
  expect(x1).toBeGreaterThan(x0);await slider.fill('2');await expect(out).toContainText('A 100.0 kPa');await expect(out).toContainText('B 200.0 kPa');await expect(out).toContainText('追加熱 270.0 J');await expect(out).toContainText('固定力 200.0 N');
  expect(+(await root.locator('[data-piston="left"]').getAttribute('x'))).toBeCloseTo(x1);expect(+(await root.locator('[data-piston="right"]').getAttribute('x'))).toBeLessThan(xR);
  await expect(root.locator('[data-thm020-graphic] svg')).toBeVisible();await expect(root.locator('[data-thm020-graph] svg')).toBeVisible();expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await page.locator('#setup svg').screenshot({path:info.outputPath('thm020-setup-'+width+'.png')});
  await page.locator('#answer-1 svg').screenshot({path:info.outputPath('thm020-force-'+width+'.png')});
  await page.locator('#answer-4 svg').screenshot({path:info.outputPath('thm020-graph-'+width+'.png')});
  await root.screenshot({path:info.outputPath('thm020-animation-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-thm020-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();
  await root.locator('[data-thm020-graphic] svg').screenshot({path:info.outputPath('thm020-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
