import {expect} from '@playwright/test';
import {svgLabelOverlaps} from '../svg-label-overlap.mjs';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-266-dynamo"]'),v=root.locator('[data-speed]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  // The original screenshot's coordinates, with the actual site CSS/font settings.
  await page.evaluate(()=>{
   const fixture=document.createElementNS('http://www.w3.org/2000/svg','svg');
   fixture.setAttribute('viewBox','0 0 360 100');fixture.setAttribute('data-overlap-fixture','');
   fixture.innerHTML='<g font-size="12"><text x="13" y="18">車輪と接触部（模式図）</text><text x="143" y="25">接触点</text></g>';
   document.querySelector('#setup').append(fixture);
  });
  const old=await svgLabelOverlaps(page,'[data-overlap-fixture]');
  expect(old.some(pair=>pair.first==='車輪と接触部（模式図）'&&pair.second==='接触点'),'old diagram must fail the rendered label detector').toBe(true);
  await page.locator('[data-overlap-fixture]').evaluate(el=>el.remove());
  expect(await svgLabelOverlaps(page),'EM-266 fixed setup '+width).toEqual([]);
  expect(await svgLabelOverlaps(page,'#solutions [data-teaching-figure] svg'),'EM-266 static solution figures '+width).toEqual([]);
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('dynamo-setup-'+width+'.png')});
  await v.fill('0');await expect(out).toContainText('平均電力 = 0.00 W');await expect(slider).toBeDisabled();
  await v.fill('3');await expect(out).toContainText('平均電力 = 1.50 W');await expect(out).toContainText('50.0%');
  await slider.fill('0.125');await expect(root.locator('[data-rotor] svg g').first()).toHaveAttribute('transform','rotate(45 180 75)');
  await v.fill('9');await expect(out).toContainText('平均電力 = 2.70 W');await expect(out).toContainText('90.0%');
  await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveText('停止');await root.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
  await root.screenshot({path:info.outputPath('dynamo-'+width+'.png')});
 }
 await page.emulateMedia({media:'print'});await expect.poll(()=>svgLabelOverlaps(page)).toEqual([]);await page.locator('#setup svg').first().screenshot({path:info.outputPath('dynamo-setup-print.png')});await expect(root.locator('[data-graph] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
