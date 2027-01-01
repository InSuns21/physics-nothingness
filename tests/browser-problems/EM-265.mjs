import {expect} from '@playwright/test';
export default async function check({page,info,ready}){
 const player=page.locator('[data-animation-kind="spring-particle-analysis"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),field=player.locator('[data-spring-field]'),play=player.locator('[data-play]');
 for(const width of [1280,390]){
 await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
 await slider.fill('12');await expect(out).toContainText('α：右壁');
 await field.selectOption('3');await expect(out).toContainText('左壁、高さ 0.033 m');
 await field.selectOption('-1');await expect(out).toContainText('左壁、高さ 1.100 m');
 await expect(out).toContainText('β：右壁');await player.screenshot({path:info.outputPath('spring-particle-'+width+'.png')});
 await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
 await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');}
 await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
