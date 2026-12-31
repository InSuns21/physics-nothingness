import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const diagram=page.locator('svg[aria-label^="端子aから抵抗R"]');
 await expect(diagram).toBeVisible();
 await expect(diagram.locator('circle')).toHaveCount(4);
 await expect(diagram.locator('text').filter({hasText:/^a$/})).toHaveCount(1);
 await expect(diagram.locator('text').filter({hasText:/^d$/})).toHaveCount(1);
 for (const width of [390,1000]){
   await page.setViewportSize({width,height:800});
   await ready(page);
   await expect(diagram).toBeVisible();
   const fits=await diagram.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=-1&&r.right<=document.documentElement.clientWidth+1;});
   expect(fits).toBe(true);
   expect(await diagram.locator('tspan').first().evaluate(el=>getComputedStyle(el).fontStyle)).toBe('italic');
 }
 await expect(page.locator('#answer-4')).toContainText('最小は4回');
}
