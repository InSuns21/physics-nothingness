import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="electric-reversal"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),trial=player.locator('[data-trial]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('A');await player.locator('[data-reset]').click();await slider.fill('20');await expect(out).toContainText('x = 4.00 cm');await expect(out).toContainText('v = 0.000 km/s');
        await trial.selectOption('B');await slider.fill('10');await expect(out).toContainText('E = 100 N/C');await expect(out).toContainText('x = 3.00 cm');
        await slider.fill('30');await expect(out).toContainText('x = 5.00 cm');await expect(player.locator('[data-reversal-body]')).toBeVisible();
        await player.screenshot({path:info.outputPath('reversal-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('reversal-setup-'+width+'.png')});await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('reversal-graph-'+width+'.png')});
        await slider.focus();await slider.press('End');await expect(out).toContainText('x = 0.00 cm');await expect(out).toContainText('v = -3.162 km/s');
        await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('30');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('試行 B');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('reversal-print.png')});await page.emulateMedia({media:'screen'});
}
