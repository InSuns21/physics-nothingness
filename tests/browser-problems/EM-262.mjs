import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const graph=page.getByRole('img',{name:/弱い電池の端子電圧/});
 const circuit=page.getByRole('img',{name:/単体の太陽電池/});
 await expect(graph).toBeVisible();
 await expect(circuit).toBeVisible();
 await expect(page.locator('#answer-5')).toBeVisible();
 await expect(page.locator('#answer-5')).toContainText('3.84 W');
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:850});await ready(page);
  for(const fig of [graph,circuit])expect(await fig.evaluate(el=>{const b=el.getBoundingClientRect();return b.left>=-1&&b.right<=document.documentElement.clientWidth+1&&b.height>0})).toBe(true);
 }
}
