import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="em-264-many-rods"]'),slide=root.locator('[data-time]');
 await expect(root).toBeVisible();await expect(root.locator('[data-state]')).toContainText('発熱 0.00 J');
 await slide.fill('100');await expect(root.locator('[data-state]')).toContainText('平均 5.40 m/s');await expect(root.locator('[data-state]')).toContainText('発熱 0.86 J');
 await slide.fill('400');await expect(root.locator('[data-state]')).toContainText('発熱 1.00 J');
 await root.locator('[data-reset]').click();await expect(slide).toHaveValue('0');
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:850});await ready(page);for(const svg of [page.getByRole('img',{name:/斜面内の二本の導体レール/}),root.getByRole('img')])expect(await svg.evaluate(el=>{const b=el.getBoundingClientRect();return b.left>=-1&&b.right<=document.documentElement.clientWidth+1&&b.height>0})).toBe(true);}
}
