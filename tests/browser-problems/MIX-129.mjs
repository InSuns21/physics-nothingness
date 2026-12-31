import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const a=page.locator('[data-animation-kind="cliff-piston-129"]');
 await expect(a).toBeVisible();await expect(page.getByRole('img',{name:'崖の上のばねと小球、崖から離れた地中の断熱ピストン'})).toBeVisible();
 await a.locator('[data-impact]').click();await expect(a.locator('[data-state]')).toContainText('小球の高さ = 0.000 m');
 const input=a.locator('[data-time]');await input.fill('0.65');
 await expect(a.locator('[data-state]')).toContainText('衝突後');
 await a.locator('[data-reset]').click();await expect(a.locator('[data-state]')).toContainText('飛行');
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});const s=await page.locator('svg[aria-label="崖の上のばねと小球、崖から離れた地中の断熱ピストン"]').evaluate(el=>({w:el.getBoundingClientRect().width,style:getComputedStyle(el.querySelector('.svg-math-label')).fontStyle}));expect(s.w).toBeLessThanOrEqual(width);expect(s.style).toBe('italic');}
 await page.emulateMedia({media:'print'});await expect(page.getByRole('img',{name:'崖の上のばねと小球、崖から離れた地中の断熱ピストン'})).toBeVisible();await page.emulateMedia({media:'screen'});
}
