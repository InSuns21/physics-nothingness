import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="inverted-pendulum-wall"]');
 await expect(root).toBeVisible();
 await root.locator('[data-release]').click();
 await expect(root.locator('[data-state]')).toContainText('離脱・下降');
 await root.locator('[data-bounce]').click();
 await expect(root.locator('[data-state]')).toContainText('反発・上昇');
 await expect(root.locator('[data-state]')).toContainText('1.00 kg·m/s');
 await root.locator('[data-apex]').click();
 await expect(root.locator('[data-time]')).toHaveValue('1000');
 await root.locator('[data-reset]').click();
 await expect(root.locator('[data-state]')).toContainText('壁に接触');
}
