import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-124"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();
  await root.locator('[data-reset]').click();await expect(out).toContainText('0.000 N');
  const y=+(await root.locator('[data-inner="0"]').getAttribute('y'));
  await slider.fill('1');await expect(out).toContainText('ばねなし 0.094 N');await expect(out).toContainText('ばねあり -0.086 N');
  expect(+(await root.locator('[data-inner="0"]').getAttribute('y'))).toBeLessThan(y);
  await slider.fill('-1');await expect(out).toContainText('ばねなし -0.094 N');await expect(out).toContainText('ばねあり 0.086 N');
  expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
  await root.screenshot({path:info.outputPath('thm124-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
