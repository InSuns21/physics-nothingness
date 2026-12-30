import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="transformer-transmission"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-transmission-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('voltage');await player.locator('[data-reset]').click();await expect(out).toContainText('負荷電力 27.00 W');
        await slider.fill('1');await expect(out).toContainText('負荷電力 40.90 W');
        await mode.selectOption('load');await expect(out).toContainText('線路損失 4.00 W');await expect(out).toContainText('負荷電力 48.00 W');
        await slider.fill('2');await expect(out).toContainText('効率 96.4%');await player.screenshot({path:info.outputPath('transmission-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('線路損失 16.00 W');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
}
