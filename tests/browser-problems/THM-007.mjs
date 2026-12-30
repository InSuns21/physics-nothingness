import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="heat-capacity-comparison"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('A 供給 = 0.00 J');
        const piston=player.locator('[data-comparison-piston="B"]'),initial=Number(await piston.getAttribute('y'));
        await player.locator('[data-comparison-ten]').click();await expect(out).toContainText('A 供給 = 39.93 J / B 供給 = 56.55 J');await expect(out).toContainText('B 仕事 = 16.62 J');expect(Number(await piston.getAttribute('y'))).toBeLessThan(initial);
        await slider.fill('30');await expect(out).toContainText('B 仕事 = 49.86 J');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.locator('[data-comparison-ten]').click();await player.screenshot({path:info.outputPath('thm007-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
