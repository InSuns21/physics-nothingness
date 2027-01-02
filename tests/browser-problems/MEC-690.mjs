import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="opposed-wedges"]');
 await expect(root).toBeVisible();
 await root.locator('[data-wedge-end]').click();
 await expect(root.locator('[data-state]')).toContainText('次の接触：床');
 await root.locator('[data-wedge-r]').evaluate(el=>{el.value='3';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await root.locator('[data-wedge-end]').click();
 await expect(root.locator('[data-state]')).toContainText('次の接触：O');
 await root.locator('[data-wedge-fixed]').check();
 await root.locator('[data-wedge-end]').click();
 await expect(root.locator('[data-state]')).toContainText('次の接触：A');
 await root.locator('[data-reset]').click();
 await expect(root.locator('[data-state]')).toContainText('飛翔中');
}
