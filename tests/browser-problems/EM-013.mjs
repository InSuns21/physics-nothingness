import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const player=page.locator('[data-animation-kind="kibble-feedback"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
 const comparator=page.locator('svg[aria-label*="共通磁場比較器"]');
 const graph=page.locator('svg[aria-label*="合力と変位の直線"]');
 async function checkTypography(){
  await expect(comparator.locator('tspan[baseline-shift="sub"]')).toHaveCount(11);
  await expect(graph.locator('tspan[baseline-shift="sub"]')).toHaveCount(1);
  const mg=graph.locator('text.svg-math-label').filter({hasText:/^mg$/});
  await expect(mg).toHaveCount(1);
  await expect(mg).toHaveCSS('font-style','italic');
  await expect(mg).toHaveCSS('stroke-width','1.1px');
  const zero=graph.locator('text.svg-math-upright');
  await expect(zero).toHaveCSS('font-style','normal');
  await expect(zero).toHaveCSS('font-family','"Times New Roman", "Liberation Serif", Times, serif');
  for(const figure of [comparator,graph]){
   const labels=await figure.locator('text.svg-math-label').evaluateAll(nodes=>nodes.map(n=>{
    const style=getComputedStyle(n),base=n.getStartPositionOfChar(0).y,box=n.getBBox(),view=n.ownerSVGElement.viewBox.baseVal;
    return {font:style.fontFamily,italic:style.fontStyle,text:n.textContent,inside:box.x>=view.x&&box.y>=view.y&&box.x+box.width<=view.x+view.width&&box.y+box.height<=view.y+view.height,
     subs:[...n.querySelectorAll('tspan[baseline-shift="sub"]')].map(t=>({smaller:parseFloat(getComputedStyle(t).fontSize)<parseFloat(style.fontSize),lower:t.getStartPositionOfChar(0).y>base,style:getComputedStyle(t).fontStyle}))};
   }));
   expect(labels.length).toBeGreaterThan(0);
   for(const l of labels){
    expect(l.font).toContain('Times New Roman');expect(l.italic).toBe('italic');expect(l.text).not.toMatch(/[_^]/);expect(l.inside).toBe(true);
    for(const sub of l.subs){expect(sub.smaller).toBe(true);expect(sub.lower).toBe(true);expect(sub.style).toBe('normal');}
   }
  }
 }
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await checkTypography();
  await comparator.screenshot({path:info.outputPath('kibble-comparator-'+width+'.png')});
  await player.locator('[data-gain]').selectOption('1');await player.locator('[data-reset]').click();
  await expect(out).toContainText('x = 0.00 nm');await expect(out).toContainText('つり合い = 3.82 nm');
  await slider.fill('0.5');await expect(out).toContainText('t = 0.750 ms');
  await player.locator('[data-gain]').selectOption('4');await expect(out).toContainText('つり合い = 0.95 nm');
  await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
  await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await player.screenshot({path:info.outputPath('kibble-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await checkTypography();await page.emulateMedia({media:'screen'});
}
