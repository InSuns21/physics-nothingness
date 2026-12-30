import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="heat-loss-calorimetry"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('試行1 ΔT = 0.000 K');
        await slider.fill('20');await expect(out).toContainText('試行1 ΔT = 0.200 K');await expect(out).toContainText('試行2 ΔT = 0.400 K');await expect(out).toContainText('熱損失 80.0 J');
        await player.screenshot({path:info.outputPath('heat-loss-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
}
