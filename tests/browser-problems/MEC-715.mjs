import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);const root=page.locator('[data-animation-kind="rotor-pendulum"]');await expect(root).toBeVisible();
 await root.locator('[data-rotor-slack]').click();await expect(root.locator('[data-state]')).toContainText('弛みの境界');await expect(root.locator('[data-state]')).toContainText('0.00 N');
 await root.locator('[data-rotor-end]').click();await expect(root.locator('[data-state]')).toContainText('放物運動');
 await root.locator('[data-reset]').click();await expect(root.locator('[data-state]')).toContainText('円運動');
}
