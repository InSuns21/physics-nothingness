import {expect} from '@playwright/test';
export default async function check({page,info,ready,p}){
 const player=page.locator('[data-animation-kind="three-star-triangle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
  await player.locator('[data-reset]').click();await expect(out).toContainText('質量比 4:1:1');
  const read=async()=>Promise.all([0,1,2].map(async i=>{const a=player.locator('[data-triangle-star="'+i+'"]');return [Number(await a.getAttribute('cx')),Number(await a.getAttribute('cy'))];}));
  const q0=await read();await slider.fill('0.25');const q=await read();
  for(let i=0;i<3;i++){expect(Math.abs(q[i][0]-(200+q0[i][1]-125))).toBeLessThan(.001);expect(Math.abs(q[i][1]-(125-(q0[i][0]-200)))).toBeLessThan(.001);}
  for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3;expect(Math.abs(Math.hypot(q[i][0]-q[j][0],q[i][1]-q[j][1])-Math.hypot(q[i][0]-q[k][0],q[i][1]-q[k][1]))).toBeLessThan(.001);}
  await expect(out).toContainText('回転角 90.0°');await player.screenshot({path:info.outputPath('mec-128-'+width+'.png')});
  await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
 }
 const mass=page.locator('svg[aria-label^="三天体A、B、Cと回転中心O"] tspan').first();
 expect(await mass.evaluate(e=>getComputedStyle(e).fontStyle)).toBe('italic');
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
