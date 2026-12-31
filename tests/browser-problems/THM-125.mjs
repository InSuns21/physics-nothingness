import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);
 const root=page.locator('[data-animation-kind="thm-125"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await ready(page);await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await expect(out).toContainText('高温側 6.000 L');await slider.fill('1');await expect(out).toContainText('総体積 10.500 L');const h1=+(await root.locator('[data-piston="hot"]').getAttribute('y'));
  await slider.fill('2');await expect(out).toContainText('圧力 196.0 kPa');await expect(out).toContainText('総体積 10.500 L');expect(+(await root.locator('[data-piston="hot"]').getAttribute('y'))).toBeGreaterThan(h1);
  await slider.fill('3');await expect(out).toContainText('高温側 6.000 L');await expect(root.locator('[data-graph] svg')).toBeVisible();
  await page.locator('#setup svg').screenshot({path:info.outputPath('thm125-setup-'+width+'.png')});await page.locator('#answer-3 svg').screenshot({path:info.outputPath('thm125-graph-'+width+'.png')});
  await root.screenshot({path:info.outputPath('thm125-animation-'+width+'.png')});await page.emulateMedia({media:'print'});await expect(root.locator('[data-device] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
