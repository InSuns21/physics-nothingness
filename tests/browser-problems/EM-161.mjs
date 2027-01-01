import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="em-161-neon"]');
 await expect(root).toBeVisible();
 await root.locator('[data-half]').click();
 await expect(root.locator('[data-state]')).toContainText('I = 0.100 A');
 await root.locator('[data-end]').click();
 await expect(root.locator('[data-state]')).toContainText('消灯');
 await expect(root.locator('[data-neon-bulb]')).toHaveAttribute('fill-opacity','0');
 await root.locator('[data-reset]').click();
 await expect(root.locator('[data-state]')).toContainText('I = 0.200 A');
 for(const width of [390,1000]){await page.setViewportSize({width,height:800});await ready(page);expect(await root.locator('svg').evaluate(el=>{const b=el.getBoundingClientRect();return b.left>=-1&&b.right<=document.documentElement.clientWidth+1})).toBe(true);}
}
