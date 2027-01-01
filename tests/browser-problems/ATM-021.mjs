import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 const setup=page.getByRole('img',{name:'中心質量と小粒子の位置、動径方向と接線方向、分布の外縁の模式図'});
 const force=page.getByRole('img',{name:'円運動の小粒子に働く万有引力は中心へ向かい速度は接線方向'});
 for(const width of [390,768,1440]){await page.setViewportSize({width,height:900});await ready(page);await expect(setup).toBeVisible();await expect(force).toBeVisible();await expect(page.locator('#answer-5')).toBeVisible();expect(await setup.locator('.svg-math-label').first().evaluate(e=>getComputedStyle(e).fontStyle)).toBe('italic');if(width!==768)await page.screenshot({path:info.outputPath('ATM-021-'+width+'.png'),fullPage:true});}
 await page.emulateMedia({media:'print'});await expect(force).toBeVisible();await page.screenshot({path:info.outputPath('ATM-021-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
