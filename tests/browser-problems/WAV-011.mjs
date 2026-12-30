import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="circular-wave-interference"]'),out=player.locator('[data-state]'),time=player.locator('[data-time]'),phase=player.locator('[data-circular-phase]'),x=player.locator('[data-circular-x]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await phase.selectOption('0');await x.fill('0.3');await player.locator('[data-reset]').click();
        await expect(out).toContainText('逆位相点 4個');await expect(out).toContainText('d = 0.360 m');
        await phase.selectOption('90');await expect(out).toContainText('逆位相点 5個');
        await x.fill('0');await expect(out).toContainText('d = 0.000 m');
        await time.fill('0.25');await expect(out).toContainText('t = 0.25 s');
        await player.locator('[data-reset]').click();expect(Number(await time.inputValue())).toBe(0);
        await play.scrollIntoViewIfNeeded();await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await expect(player.locator('[data-circular-graphic] svg')).toBeVisible();
        await player.screenshot({path:info.outputPath('circular-wave-'+width+'.png')});
        await page.emulateMedia({media:'print'});await expect(play).not.toBeVisible();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
      }
}
