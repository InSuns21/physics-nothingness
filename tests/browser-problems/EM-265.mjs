import {expect} from '@playwright/test';
async function checkNestedQuestionList(page){
 const outer=page.locator('#q-5');
 const rows=outer.locator(':scope > div > ul > li');
 await expect(rows).toHaveCount(3);
 await expect(outer).toHaveCSS('display','grid');
 for(const row of await rows.all()){
  await expect(row).toHaveCSS('display','list-item');
  await expect(row).not.toHaveCSS('list-style-type','none');
  const positions=await row.evaluate(el=>{
   const result=[];
   for(const node of el.childNodes){
    if(node.nodeType!==Node.TEXT_NODE)continue;
    const math=node.previousSibling;
    if(!(math instanceof Element)||!math.matches('mjx-container'))continue;
    for(let i=0;i<node.textContent.length;i++){
     if(node.textContent[i]!=='、')continue;
     const range=document.createRange();range.setStart(node,i);range.setEnd(node,i+1);
     const a=math.getBoundingClientRect(),b=range.getBoundingClientRect();
     result.push({sameLine:Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>0,after:b.left>=a.right-1});
    }
   }
   return result;
  });
  expect(positions.length).toBeGreaterThan(0);
  expect(positions.every(p=>p.sameLine&&p.after)).toBe(true);
 }
}
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="spring-particle-analysis"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),field=player.locator('[data-spring-field]'),play=player.locator('[data-play]');
 for(const width of [1280,390]){
 await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
 await checkNestedQuestionList(page);
 await page.locator('#q-5').screenshot({path:info.outputPath('spring-particle-list-'+width+'.png')});
 await slider.fill('12');await expect(out).toContainText('α：右壁');
 await field.selectOption('3');await expect(out).toContainText('左壁、高さ 0.033 m');
 await field.selectOption('-1');await expect(out).toContainText('左壁、高さ 1.100 m');
 await expect(out).toContainText('β：右壁');await player.screenshot({path:info.outputPath('spring-particle-'+width+'.png')});
 await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
 await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');}
 await page.emulateMedia({media:'print'});await checkNestedQuestionList(page);await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
