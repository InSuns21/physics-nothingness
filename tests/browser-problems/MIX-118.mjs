import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const graph=page.getByRole('img',{name:'一定の定常光度に三角形のバーストが重なる光度グラフ'});
 await expect(graph).toBeVisible();
 await expect(page.getByRole('img',{name:'伴星から中性子星への物質移動と観測衛星の模式図'})).toBeVisible();
 await expect(page.locator('#answer-5')).toBeVisible();
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});await expect(graph).toBeVisible(); const v=await graph.evaluate(el=>({width:el.getBoundingClientRect().width,style:getComputedStyle(el.querySelector('.svg-math-label')).fontStyle}));expect(v.width).toBeLessThanOrEqual(width);expect(v.style).toBe('italic');}
 await page.emulateMedia({media:'print'});await expect(graph).toBeVisible();await page.emulateMedia({media:'screen'});
}
