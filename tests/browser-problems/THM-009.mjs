import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="rectangular-cycle"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-cycle-choice]').selectOption('0');
        await player.locator('[data-reset]').click();await expect(out).toContainText('圧力 = 100.0 kPa');
        await slider.fill('1');await expect(out).toContainText('圧力 = 225.0 kPa');await expect(out).toContainText('体積 = 1.60 L');
        await slider.fill('2');await expect(out).toContainText('体積 = 2.80 L');await expect(out).toContainText('累積受熱 = 975.0 J');
        await player.locator('[data-cycle-end]').click();await expect(out).toContainText('累積仕事 = 150.0 J');await expect(out).toContainText('累積放熱 = 825.0 J');
        await player.locator('[data-cycle-choice]').selectOption('1');await expect(out).toContainText('累積受熱 = 1055.0 J');await expect(out).toContainText('累積放熱 = 905.0 J');
        await player.screenshot({path:info.outputPath('rectangular-cycle-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
