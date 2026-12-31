import {expect} from '@playwright/test';
export default async function check({page,ready,info}){
 await ready(page);const root=page.locator('[data-animation-kind="em-047"]'),out=root.locator('[data-state]'),slider=root.locator('[data-time]');await expect(root).toBeVisible();
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await root.locator('[data-reset]').click();
  await slider.fill('0.1');await expect(out).toContainText('進入・時計回り');await expect(out).toContainText('0.040 N');
  await slider.fill('0.3');await expect(out).toContainText('退出・反時計回り');await expect(out).toContainText('0.040 N');
  await slider.fill('0.5');await expect(out).toContainText('0.020 N');await slider.fill('0.8');await expect(out).toContainText('0.024 J');
  await expect(root.locator('[data-force-point]')).toBeVisible();expect(await root.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2);await root.screenshot({path:info.outputPath('em047-'+width+'.png')});
  await page.emulateMedia({media:'print'});await expect(root.locator('[data-em047-graphic] svg').first()).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
 }
 await root.locator('[data-reset]').click();await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await root.locator('[data-play]').click();await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
}
