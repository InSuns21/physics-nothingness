import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const setup=page.locator('#setup svg').first();
 const graph=page.locator('#answer-2 svg').first();
 const force=page.locator('#answer-3 svg').first();
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});
  await ready(page);
  for(const [name,figure] of [['setup',setup],['graph',graph],['force',force]]){
   await expect(figure).toBeVisible();
   await figure.scrollIntoViewIfNeeded();
   await figure.screenshot({path:info.outputPath('em158-'+name+'-'+width+'.png')});
  }
  await expect(graph).toHaveAttribute('aria-label',/平均起電力/);
  await expect(force).toHaveAttribute('aria-label',/自由物体図/);
 }
 await page.emulateMedia({media:'print'});
 await expect(setup).toBeVisible();
 await setup.screenshot({path:info.outputPath('em158-print.png')});
 await page.emulateMedia({media:'screen'});
}
