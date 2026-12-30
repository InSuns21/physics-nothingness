import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="em-036"]'),out=root.locator('[data-state]');
 await expect(root).toBeVisible();await expect(out).toContainText('大：8.00 V');
 await root.locator('[data-next]').click();await expect(out).toContainText('小：6.00 V');await expect(out).toContainText('R₁累積：24.00 μJ');
 await root.locator('[data-next]').click();await expect(out).toContainText('小：0.00 V');await expect(out).toContainText('R₂累積：18.00 μJ');
 await root.locator('[data-next]').click();await root.locator('[data-next]').click();await expect(out).toContainText('大：4.50 V');await expect(out).toContainText('合計：96.00 μJ');
 await root.locator('[data-reset]').click();await expect(out).toContainText('大：8.00 V');
 await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();
 await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
 for(const width of [390,1000]){
  await page.setViewportSize({width,height:800});await root.scrollIntoViewIfNeeded();
  await expect(root.locator('[data-em036-graphic] svg')).toBeVisible();await expect(root.locator('[data-em036-graph] svg')).toBeVisible();
  const overflow=await root.evaluate(el=>el.scrollWidth-el.clientWidth);expect(overflow).toBeLessThanOrEqual(2);
 }
}
