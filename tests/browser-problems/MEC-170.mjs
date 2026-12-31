import {expect} from '@playwright/test';
export default async function check({page}){
 const root=page.locator('[data-animation-kind="five-section-track"]');
 await expect(root).toBeVisible();
 await root.locator('[data-track-mode]').selectOption('free');
 await root.locator('[data-time]').evaluate(el=>{el.value='1';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await expect(root.locator('[data-state]')).toContainText('最高点');
 await root.locator('[data-reset]').click();
 await expect(root.locator('[data-state]')).toContainText('0.000 s');
 await root.locator('[data-track-mode]').selectOption('forced');
 await expect(root.locator('[data-track-ball]')).toBeVisible();
}
