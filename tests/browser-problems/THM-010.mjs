import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="selective-membrane"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),plate=player.locator('[data-membrane-plate]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('左室 2.00 L');await expect(out).toContainText('必要な左向き外力 250.0 N');
        const d=await plate.getAttribute('d');await slider.fill('0.5');await expect(out).toContainText('左室 3.00 L');expect(await plate.getAttribute('d')).not.toBe(d);
        await slider.fill('1');await expect(out).toContainText('左室 4.00 L');await expect(out).toContainText('必要な左向き外力 125.0 N');await expect(out).toContainText('右全圧 83.3 kPa');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('selective-membrane-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
