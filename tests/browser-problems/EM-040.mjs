import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="em-040"]'),out=root.locator('[data-state]');
 await expect(root).toBeVisible();await expect(out).toContainText('線路損失 13.00 W');
 await root.locator('[data-optimal]').click();await expect(out).toContainText('線路損失 4.00 W');await expect(out).toContainText('容量 3.00 A / コイル 3.00 A');
 await root.locator('[data-mode]').selectOption('2');await expect(out).toContainText('線路損失 24.25 W');
 await root.locator('[data-optimal]').click();await expect(out).toContainText('1/L 2000 H⁻¹');await expect(out).toContainText('線路損失 4.00 W');
 await root.locator('[data-reset]').click();await expect(out).toContainText('線路損失 13.00 W');
 await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:800});await root.scrollIntoViewIfNeeded();
  await expect(root.locator('[data-em040-graphic] svg')).toBeVisible();await expect(root.locator('[data-em040-graph] svg')).toBeVisible();
  expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-em040-graphic] svg')).toBeVisible();await expect(root.locator('[data-em040-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
