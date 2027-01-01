import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-127"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await ready(page);await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('左室 66.67 kPa');await expect(out).toContainText('中間室 0.00 kPa');
  const x0=Number(await root.locator('[data-piston-b]').getAttribute('x'));const c0=Number(await root.locator('[data-piston-c]').getAttribute('x'));
  await slider.fill('1');await expect(out).toContainText('左室 100.00 kPa');expect(Number(await root.locator('[data-piston-b]').getAttribute('x'))).toBeCloseTo(x0,5);
  await slider.fill('2');const c2=Number(await root.locator('[data-piston-c]').getAttribute('x'));expect(c2).toBeGreaterThan(c0);await expect(out).toContainText('投入 65.0 J');
  await slider.fill('3');await expect(out).toContainText('通電 9.25 s');const b3=Number(await root.locator('[data-piston-b]').getAttribute('x'));expect(Number(await root.locator('[data-piston-c]').getAttribute('x'))).toBeCloseTo(c2,5);
  await slider.fill('4');await expect(out).toContainText('左室 102.56 kPa');await expect(out).toContainText('中間室 102.56 kPa');await expect(out).toContainText('平均温度 1000.0 K');expect(Number(await root.locator('[data-piston-b]').getAttribute('x'))).toBeLessThan(b3);expect(Number(await root.locator('[data-piston-c]').getAttribute('x'))).toBeCloseTo(c2,5);
  await expect(root.locator('[data-graph] svg')).toBeVisible();
  const styles=await root.locator('[data-graph] svg text:has(tspan.svg-math-label)').first().evaluate(el=>[getComputedStyle(el.querySelector('tspan')).fontStyle,getComputedStyle(el).fontStyle]);expect(styles).toEqual(['italic','normal']);
  await page.locator('#setup svg').screenshot({path:info.outputPath('thm127-setup-'+width+'.png')});await root.screenshot({path:info.outputPath('thm127-animation-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-device] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
