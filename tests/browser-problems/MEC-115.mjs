import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="latitude-plumb"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('地心向き 9.80 m/s²');await expect(out).toContainText('傾き 0.00°');
        await slider.fill('45');await expect(out).toContainText('地心向き 9.90 m/s²');await expect(out).toContainText('赤道向き 0.10 m/s²');await expect(out).toContainText('傾き 0.58°');await expect(player.locator('[data-latitude-bob]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('latitude-plumb-'+width+'.png')});
        await slider.fill('90');await expect(out).toContainText('地心向き 10.00 m/s²');await expect(out).toContainText('傾き 0.00°');await expect(player.locator('[data-latitude-centrifugal]')).toHaveCount(0);
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
