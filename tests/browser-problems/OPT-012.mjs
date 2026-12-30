import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="defocus-circle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('ぼけ径 0.400 cm');
        await slider.fill('15');await expect(out).toContainText('ぼけ径 0.000 cm');
        await slider.fill('12');await player.locator('[data-aperture]').selectOption('0.5');await expect(out).toContainText('ぼけ径 0.200 cm / 全光量 0.25 倍');
        await expect(player.locator('[data-graph-point]')).toHaveCount(1);await player.screenshot({path:info.outputPath('defocus-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(12);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
