import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="hemisphere-release"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),beta=player.locator('[data-hemisphere-beta]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-hemisphere-mode]').selectOption('fixed');await beta.selectOption('0.25');await player.locator('[data-reset]').click();await expect(out).toContainText('N/(mg) = 0.75');
        await player.locator('[data-hemisphere-release]').click();await expect(out).toContainText('y = 0.90 m');await expect(out).toContainText('N/(mg) = 0.00');
        await slider.fill('1');await expect(out).toContainText('着地');await expect(out).toContainText('x = 1.40 m');
        await player.screenshot({path:info.outputPath('mec-103-'+width+'.png')});
        await beta.selectOption('0.60');await expect(out).toContainText('N/(mg) = 0.40');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await beta.selectOption('0.078125');await player.locator('[data-hemisphere-mode]').selectOption('moving');await player.locator('[data-hemisphere-ratio]').selectOption('1');await expect(player.locator('[data-hemisphere-compare]')).toContainText('固定 0.83 m / 可動 0.90 m');await player.locator('[data-hemisphere-release]').click();await expect(out).toContainText('U = -0.64 m/s');await expect(out).toContainText('y = 0.90 m');await expect(out).toContainText('N/(mg) = 0.00');await expect(player.locator('[data-hemisphere-table]')).toBeVisible();await player.screenshot({path:info.outputPath('mec-103-moving-'+width+'.png')});await slider.fill('1');await expect(out).toContainText('着地');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-hemisphere-device] svg')).toBeVisible();await expect(player.locator('[data-hemisphere-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
