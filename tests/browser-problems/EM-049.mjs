import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const root=page.locator('[data-animation-kind="em-049"]'),slider=root.locator('[data-time]'),trial=root.locator('[data-trial]'),out=root.locator('[data-state]'),play=root.locator('[data-play]');
 for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await root.scrollIntoViewIfNeeded();await ready(page);await trial.selectOption('1');await slider.fill('0.5');await expect(out).toContainText('1.75e-14 N');await slider.fill('1');await expect(out).toContainText('張力消失');await expect(out).toContainText('4.00 m/s');await trial.selectOption('2');await expect(out).toContainText('4.00 s');await root.screenshot({path:info.outputPath('em049-'+width+'.png')});}
 await root.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(slider).toBeHidden();await expect(root.locator('[data-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
