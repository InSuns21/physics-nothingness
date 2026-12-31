import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
const cone=page.getByRole('img',{name:'爆発源から左右の逆向き円錐へガンマ線を放射し、右の円錐内に検出器を置く側面模式図'});const graph=page.getByRole('img',{name:/有限カタログ内の検出頻度/});
for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});await ready(page);await expect(cone).toBeVisible();await expect(graph).toBeVisible();await expect(page.locator('#answer-6')).toBeVisible();expect(await cone.locator('.svg-math-label').first().evaluate(e=>getComputedStyle(e).fontStyle)).toBe('italic');if(width!==768)await page.screenshot({path:info.outputPath('ATM-019-'+width+'.png'),fullPage:true});}
await page.emulateMedia({media:'print'});await expect(graph).toBeVisible();await page.screenshot({path:info.outputPath('ATM-019-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
