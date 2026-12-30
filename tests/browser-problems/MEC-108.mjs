import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="two-string-circle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),sel=player.locator('[data-strings-lambda]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await sel.selectOption('3.2');await expect(out).toContainText('上糸 5.20 N / 下糸 1.20 N');
        await sel.selectOption('1.25');await expect(out).toContainText('上糸 2.50 N / 下糸 0.00 N');await expect(out).toContainText('z = -0.15 m');
        await sel.selectOption('2');await expect(out).toContainText('境界');await expect(out).toContainText('上糸 4.00 N');
        await sel.selectOption('0.8');await expect(out).toContainText('円運動なし');
        await sel.selectOption('3.2');await slider.fill('0.25');await player.screenshot({path:info.outputPath('mec-108-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-strings-device] svg')).toBeVisible();await expect(player.locator('[data-strings-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
