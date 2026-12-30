import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="weigh-immersion"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('秤の増分 0.00 N');
        await slider.fill('0.5');await expect(out).toContainText('上の糸 3.00 N');await expect(out).toContainText('秤の増分 3.00 N');
        await player.locator('[data-weigh-float]').click();await expect(out).toContainText('C 自由浮上');await expect(out).toContainText('浸水深さ 6.00 cm');
        await slider.fill('2');await expect(out).toContainText('底の糸 4.00 N');await expect(out).toContainText('秤の増分 6.00 N');
        await player.screenshot({path:info.outputPath('weigh-immersion-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('weigh-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
