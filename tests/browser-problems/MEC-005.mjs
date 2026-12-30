import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="cone-motion"]'),slider=player.locator('[data-time]'),trial=player.locator('[data-cone-trial]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('circle');await slider.fill('1');await expect(out).toContainText('r = 0.300 m');
        await trial.selectOption('slow');await slider.fill('0.2');await expect(out).toContainText('3.500 J/kg');
        const slow=Number((await out.textContent()).match(/r = ([0-9.]+) m/)[1]);expect(slow).toBeLessThan(.3);
        await trial.selectOption('fast');await slider.fill('0.2');await expect(out).toContainText('7.000 J/kg');
        const fast=Number((await out.textContent()).match(/r = ([0-9.]+) m/)[1]);expect(fast).toBeGreaterThan(.3);
        await expect(player.locator('[data-cone-ball]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('cone-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
