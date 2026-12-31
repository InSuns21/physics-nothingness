import {expect} from '@playwright/test';
export default async function check({page}){
 const root=page.locator('[data-animation-kind="arrival-angle"]');
 await expect(root).toBeVisible();
 const slider=root.locator('[data-time]');await slider.fill('255');await expect(root.locator('[data-state]')).toContainText('B: 0.80 T');
 await root.locator('[data-angle-ratio]').selectOption('20');await expect(root.locator('[data-state]')).toContainText('B: 0.75 T');
 await root.locator('[data-reset]').click();await expect(root.locator('[data-state]')).toContainText('sin θ = 0.0000');
 await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
