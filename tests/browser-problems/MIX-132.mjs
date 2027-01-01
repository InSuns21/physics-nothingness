import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 const setup=page.getByRole('img',{name:'密閉容器の左の電子銃と導電性ワイヤで吊るした金属板、希薄気体'});
 const graph=page.getByRole('img',{name:/圧力と測定力のグラフ/});
 const flux=page.getByRole('img',{name:/左面と右面で分子が入射/});
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:900});await ready(page);
  await expect(setup).toBeVisible();await expect(graph).toBeVisible();await expect(flux).toBeVisible();await expect(page.locator('#answer-5')).toBeVisible();
  await page.screenshot({path:info.outputPath('MIX-132-'+width+'.png'),fullPage:true});
 }
 await page.emulateMedia({media:'print'});await expect(graph).toBeVisible();await page.screenshot({path:info.outputPath('MIX-132-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
}
