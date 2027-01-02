import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="slope-billiards"]');await expect(root).toBeVisible();
 await root.locator('[data-billiard-turn]').click();await expect(root.locator('[data-state]')).toContainText('Bが反射');
 await root.locator('[data-billiard-end]').click();await expect(root.locator('[data-state]')).toContainText('両球が上段');await expect(root.locator('[data-state]')).toContainText('0.662 m');
 await root.locator('[data-reset]').click();await expect(root.locator('[data-state]')).toContainText('0.000 m');
}
