import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-035"]'),slider=root.locator('[data-time]'),mode=root.locator('[data-mode]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
  await mode.selectOption('single');await root.locator('[data-reset]').click();await expect(out).toContainText('q₁ 8.000 μC');
  await slider.fill('0.5');await expect(out).toContainText('q₁ 0.000 μC');await expect(out).toContainText('q₂ -8.000 μC');await expect(out).toContainText('全エネルギー 32.000 μJ');
  await expect(root.locator('[data-plate-left="1"]')).toHaveAttribute('stroke','#435462');
  await expect(root.locator('[data-plate-right="1"]')).toHaveAttribute('stroke','#435462');
  await expect(root.locator('[data-charge-graph] svg')).toBeVisible();await expect(root.locator('[data-current-graph] svg')).toBeVisible();
  await mode.selectOption('same');await expect(out).toContainText('q₂ 8.000 μC');await expect(out).toContainText('全エネルギー 64.000 μJ');
  await mode.selectOption('opposite');await expect(out).toContainText('q₂ -8.000 μC');await slider.fill('0.25');await expect(out).toContainText('q₁ -8.000 μC');await expect(out).toContainText('q₂ 8.000 μC');
  await mode.selectOption('single');await slider.fill('0.5');await root.screenshot({path:info.outputPath('em035-'+width+'.png')});
  await page.locator('#setup svg').first().screenshot({path:info.outputPath('em035-setup-'+width+'.png')});
  await page.locator('#answer-4 svg').first().screenshot({path:info.outputPath('em035-graph-'+width+'.png')});
 }
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
 await page.emulateMedia({media:'print'});await expect(root.locator('[data-motion] svg')).toBeVisible();await expect(slider).toBeHidden();await root.screenshot({path:info.outputPath('em035-print.png')});await page.emulateMedia({media:'screen'});
}
