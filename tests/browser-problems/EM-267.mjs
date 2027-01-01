import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-267-swing"]'),mode=root.locator('[data-mode]'),res=root.locator('[data-resistance]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('off');await res.selectOption('1');await root.locator('[data-reset]').click();
  await expect(out).toContainText('振れ角 0.100 rad');await expect(out).toContainText('電流 0.000 A');
  await slider.fill('8');await expect(out).toContainText('時刻 8.00 s');
  await mode.selectOption('dc');await expect(out).toContainText('平衡角 0.644 rad');await expect(out).toContainText('電流 1.500 A');
  await res.selectOption('2');await expect(out).toContainText('平衡角 0.359 rad');await expect(out).toContainText('電流 0.750 A');
  await mode.selectOption('ac');await expect(slider).toHaveValue('0');await expect(out).toContainText('電流 0.050 A');
  await res.selectOption('1');await expect(out).toContainText('電流 0.100 A');
  await slider.fill('1.5');await expect(out).toContainText('時刻 1.50 s');
  await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('停止');
  await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  // Text-text overlap is checked in each scientific SVG using rendered bounding boxes.
  const overlaps=await page.locator('svg[role="img"]:visible').evaluateAll(svgs=>svgs.flatMap(svg=>{
   const ts=[...svg.querySelectorAll('text')].map(t=>({label:t.textContent,b:t.getBoundingClientRect()}));
   return ts.flatMap((a,i)=>ts.slice(i+1).filter(c=>Math.min(a.b.right,c.b.right)-Math.max(a.b.left,c.b.left)>1&&Math.min(a.b.bottom,c.b.bottom)-Math.max(a.b.top,c.b.top)>1).map(c=>a.label+' / '+c.label));
  }));
  expect(overlaps).toEqual([]);
  await root.screenshot({path:info.outputPath('swing-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
