import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
  const root=page.locator('[data-animation-kind="em-043"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
  for(const width of [1280,768,390]){
    await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);
    await expect(page.locator('#setup svg text').filter({hasText:/^q$/}).first()).toHaveCSS('font-family', /Times New Roman/);
    await expect(page.locator('#answer-3 svg text').filter({hasText:/^V$/}).first()).toHaveCSS('font-family', /Times New Roman/);
    await root.locator('[data-reset]').click();await slider.fill('2');await expect(out).toContainText('電圧 6.0 V');await expect(out).toContainText('電流 0.0 mA');
    await slider.fill('3');await expect(out).toContainText('電流 2.0 mA');
    await slider.fill('4');await expect(out).toContainText('発熱 36.0 μJ');
    await slider.fill('7');await expect(out).toContainText('電流 −2.0 mA');
    await slider.fill('8');await expect(out).toContainText('発熱 72.0 μJ');
    await root.screenshot({path:info.outputPath('em043-'+width+'.png')});await page.locator('#setup svg').first().screenshot({path:info.outputPath('em043-setup-'+width+'.png')});await page.locator('#answer-3 svg').first().screenshot({path:info.outputPath('em043-graph-'+width+'.png')});
  }
  await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
  await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await root.screenshot({path:info.outputPath('em043-print.png')});await page.emulateMedia({media:'screen'});
}
