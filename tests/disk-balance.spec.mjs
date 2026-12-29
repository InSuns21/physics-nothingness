import {test,expect} from '@playwright/test';
test('MEC-006 balancing controls',async({page})=>{
 await page.goto('/problems/MEC-006.html');await page.locator('[data-open-answers]').click();
 const p=page.locator('[data-animation-kind="disk-balance"]'),s=p.locator('[data-time]');
 await s.fill('8');await expect(p.locator('[data-disk-com]')).toHaveAttribute('cx','190.000');
 await s.fill('10');await expect(p.locator('[data-state]')).toContainText('0.0090 N m');
 await p.locator('[data-reset]').click();await expect(s).toHaveValue('7');
});
