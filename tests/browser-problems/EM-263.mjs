import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const root=page.locator('[data-animation-kind="em-263-rotor"]');
 const slide=root.locator('[data-time]');
 await expect(root).toBeVisible();
 await slide.fill('50');await expect(root.locator('[data-state]')).toContainText('水平 6.25 mV');
 await slide.fill('100');await expect(root.locator('[data-state]')).toContainText('鉛直 50.00 mV');
 await root.locator('[data-reset]').click();await expect(slide).toHaveValue('0');
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:850});await ready(page);for(const svg of [page.getByRole('img',{name:/二枚の導体円板と偏心/}),root.getByRole('img')])expect(await svg.evaluate(el=>{const b=el.getBoundingClientRect();return b.left>=-1&&b.right<=document.documentElement.clientWidth+1&&b.height>0})).toBe(true);}
}
